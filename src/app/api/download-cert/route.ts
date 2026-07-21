import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import {
  isSuspiciousDownloadAttempt,
  createAuditLog,
  createCertificateVerificationCode,
} from "@/lib/security";

// Rate limiter: 10 certificate downloads per minute per IP
const limiter = rateLimit({
  uniqueTokenPerInterval: 500,
  interval: 60 * 1000, // 1 minute
});

/**
 * Get client IP address from request
 */
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0] : "unknown";
}

/**
 * GET: Log certificate view/download and return URL
 */
export async function GET(request: NextRequest) {
  try {
    const certificateId = request.nextUrl.searchParams.get("id");
    const action = (request.nextUrl.searchParams.get("action") ||
      "download") as "download" | "view" | "share";

    if (!certificateId || isNaN(Number(certificateId))) {
      return NextResponse.json(
        { error: "Invalid certificate ID" },
        { status: 400 }
      );
    }

    const clientIP = getClientIP(request);
    const userAgent = request.headers.get("user-agent") || "unknown";

    // Check for suspicious activity
    const isSuspicious = isSuspiciousDownloadAttempt(userAgent, 1);

    if (isSuspicious) {
      const auditLog = createAuditLog(
        Number(certificateId),
        userAgent,
        clientIP,
        action,
        "blocked",
        "Suspicious user agent detected"
      );
      console.warn("🚨 Suspicious certificate download attempt:", auditLog);

      return NextResponse.json(
        { error: "Download blocked due to suspicious activity" },
        { status: 403 }
      );
    }

    // Rate limiting
    try {
      await limiter.check(10, clientIP); // 10 downloads per minute
    } catch {
      const auditLog = createAuditLog(
        Number(certificateId),
        userAgent,
        clientIP,
        action,
        "blocked",
        "Rate limit exceeded"
      );
      console.log("⚠️ Rate limit audit:", auditLog);

      return NextResponse.json(
        { error: "Too many downloads. Please try again later." },
        { status: 429 }
      );
    }

    // Generate verification code
    const verificationCode = createCertificateVerificationCode(
      Number(certificateId)
    );

    // Log the access
    const auditLog = createAuditLog(
      Number(certificateId),
      userAgent,
      clientIP,
      action,
      "success"
    );
    console.log("📋 Certificate access audit:", auditLog);

    // Return signed URL with verification code
    return NextResponse.json(
      {
        success: true,
        certificateId,
        verificationCode,
        timestamp: new Date().toISOString(),
        message: "Certificate access logged. Download begins shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Certificate download error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}

/**
 * POST: Track certificate share/download with consent
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { certificateId, action, consentGiven } = body;

    if (!certificateId) {
      return NextResponse.json(
        { error: "Certificate ID is required" },
        { status: 400 }
      );
    }

    // Ensure user has given consent
    if (!consentGiven) {
      return NextResponse.json(
        {
          error: "You must accept the terms before downloading certificates",
        },
        { status: 400 }
      );
    }

    const clientIP = getClientIP(request);
    const userAgent = request.headers.get("user-agent") || "unknown";

    // Log with consent
    const auditLog = createAuditLog(
      certificateId,
      userAgent,
      clientIP,
      action || "download",
      "success"
    );
    console.log("✅ Certificate download with consent:", auditLog);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for respecting the certificate ownership.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Certificate tracking error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
