import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { isValidEmail, sanitizeInput } from "@/lib/security";
import { createHmac } from "crypto";
import { readFileSync } from "fs";
import { join } from "path";

// Rate limiter: 3 resume requests per hour per IP
const limiter = rateLimit({
  uniqueTokenPerInterval: 500,
  interval: 60 * 60 * 1000, // 1 hour
});

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0].trim() : "unknown";
}

/**
 * Generate a short-lived signed download token (30 min expiry).
 * Uses '|' as separator to avoid collisions with IPv6 colons.
 */
function generateToken(ip: string): string {
  const secret = process.env.RESUME_SECRET || "fallback-dev-secret-change-in-prod";
  const timestamp = Date.now();
  const payload = `${ip}|${timestamp}`;
  const hmac = createHmac("sha256", secret).update(payload).digest("hex").slice(0, 16);
  return Buffer.from(`${payload}|${hmac}`).toString("base64url");
}

/** Verify the signed token and check expiry */
export function verifyToken(token: string, ip: string): boolean {
  try {
    const secret = process.env.RESUME_SECRET || "fallback-dev-secret-change-in-prod";
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    // Format: "ip|timestamp|hmac" — pipe separator handles IPv6 addresses safely
    const parts = decoded.split("|");
    if (parts.length < 3) return false;
    const hmac = parts[parts.length - 1];
    const timestampStr = parts[parts.length - 2];
    const tokenIp = parts.slice(0, parts.length - 2).join("|");
    const timestamp = parseInt(timestampStr, 10);

    // Check expiry: 30 minutes
    if (isNaN(timestamp) || Date.now() - timestamp > 30 * 60 * 1000) return false;

    // Verify HMAC
    const payload = `${tokenIp}|${timestampStr}`;
    const expectedHmac = createHmac("sha256", secret)
      .update(payload)
      .digest("hex")
      .slice(0, 16);

    return hmac === expectedHmac;
  } catch {
    return false;
  }
}

/**
 * POST /api/resume
 * Accepts: { name, email, company?, purpose? }
 * Returns: { downloadUrl } — signed, expires in 30 min
 */
export async function POST(request: NextRequest) {
  const clientIP = getClientIP(request);
  const userAgent = request.headers.get("user-agent") || "unknown";

  // Rate limit: 3 per hour per IP
  try {
    await limiter.check(3, `resume:${clientIP}`);
  } catch {
    console.warn(`[RESUME] Rate limit hit: ${clientIP}`);
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: { name?: string; email?: string; company?: string; purpose?: string; vipCode?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = sanitizeInput(body.name || "").trim();
  const email = sanitizeInput(body.email || "").trim();
  const company = sanitizeInput(body.company || "").trim();
  const purpose = sanitizeInput(body.purpose || "").trim();
  const vipCode = sanitizeInput(body.vipCode || "").trim();

  // Validate User Details
  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Please provide your name (min 2 chars)." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  // Strictly enforce the Access Code
  const expectedCode = process.env.RESUME_VIP_CODE;
  if (!expectedCode) {
    // Failsafe: If the dev forgot to set the code in env, block all downloads to maintain security
    return NextResponse.json({ error: "Server misconfiguration. Access code not set." }, { status: 500 });
  }
  if (vipCode !== expectedCode) {
    console.warn(`[RESUME] Invalid access code attempt from ${clientIP}: ${vipCode}`);
    return NextResponse.json({ error: "Invalid Access Code. Please check and try again." }, { status: 403 });
  }

  // Generate short-lived download token
  const token = generateToken(clientIP);
  const downloadUrl = `/api/resume?token=${token}`;

  // Send EmailJS Notification
  if (process.env.EMAILJS_SERVICE_ID) {
    try {
      await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Origin": "http://localhost:3000",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
        body: JSON.stringify({
          service_id: process.env.EMAILJS_SERVICE_ID,
          template_id: process.env.EMAILJS_TEMPLATE_ID,
          user_id: process.env.EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: "Portfolio Security System",
            from_email: "security@spiky-portfolio.com",
            to_email: process.env.CONTACT_EMAIL || "shivsim2005@gmail.com",
            subject: `🚨 Resume Downloaded by ${name}`,
            message: `Your resume was just downloaded securely.\n\nDetails:\nName: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\nPurpose: ${purpose}\nIP Address: ${clientIP}\nTime: ${new Date().toISOString()}`,
            reply_to: email,
          },
        }),
      });
    } catch (err) {
      console.error("[RESUME] Failed to send email notification", err);
      // We don't fail the download if the notification fails, just log it.
    }
  }

  // Audit log — goes to Vercel logs / server console
  console.log(
    JSON.stringify({
      event: "RESUME_DOWNLOAD_SUCCESS",
      timestamp: new Date().toISOString(),
      ip: clientIP,
      userAgent,
      name,
      email,
      company: company || "—",
      purpose: purpose || "—",
    })
  );

  return NextResponse.json({ downloadUrl }, { status: 200 });
}

/**
 * GET /api/resume?token=xxx
 * Validates the signed token then serves the resume PDF.
 */
export async function GET(request: NextRequest) {
  const clientIP = getClientIP(request);
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");

  if (!token || !verifyToken(token, clientIP)) {
    return NextResponse.json(
      { error: "Invalid or expired download link. Please request a new one." },
      { status: 403 }
    );
  }

  // Log the actual file access
  console.log(
    JSON.stringify({
      event: "RESUME_FILE_SERVED",
      timestamp: new Date().toISOString(),
      ip: clientIP,
    })
  );

  // Serve the PDF directly as a buffer — no redirect needed
  // This avoids any port-mismatch or redirect issues in dev/prod
  try {
    const filePath = join(process.cwd(), "public", "resume.pdf");
    const fileBuffer = readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Shivam_Kumar_Resume.pdf"',
        "Content-Length": fileBuffer.byteLength.toString(),
        "Cache-Control": "no-store, no-cache",
      },
    });
  } catch {
    console.error("[RESUME] Failed to read resume.pdf from public/");
    return NextResponse.json({ error: "Resume file not found." }, { status: 404 });
  }
}
