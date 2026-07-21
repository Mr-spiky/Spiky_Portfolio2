import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import {
  validateContactForm,
  sanitizeInput,
  createAuditLog,
} from "@/lib/security";

// Rate limiter: 5 requests per minute per IP
const limiter = rateLimit({
  uniqueTokenPerInterval: 500,
  interval: 60 * 1000, // 1 minute
});

/**
 * Verify Cloudflare Turnstile token
 */
async function verifyTurnstileToken(token: string): Promise<boolean> {
  try {
    const formData = new URLSearchParams();
    formData.append("secret", process.env.TURNSTILE_SECRET_KEY || "");
    formData.append("response", token);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      }
    );

    const data = await response.json();
    return data.success === true;
  } catch (error) {
    console.error("Turnstile verification failed:", error);
    return false;
  }
}


/**
 * Get client IP address from request
 */
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0] : "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const clientIP = getClientIP(request);
    const userAgent = request.headers.get("user-agent") || "unknown";

    // Rate limiting
    try {
      await limiter.check(5, clientIP); // 5 requests per minute
    } catch {
      const auditLog = createAuditLog(
        0,
        userAgent,
        clientIP,
        "view",
        "blocked",
        "Rate limit exceeded"
      );
      console.log("Rate limit audit:", auditLog);

      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();

    // Validate Turnstile token (if provided)
    const isDevelopment = process.env.NODE_ENV === 'development';
    const isDummySecret = process.env.TURNSTILE_SECRET_KEY?.startsWith('1x00000');

    if (process.env.TURNSTILE_SECRET_KEY && !isDevelopment && !isDummySecret) {
      if (!body.turnstileToken) {
        return NextResponse.json(
          { error: "CAPTCHA verification required" },
          { status: 400 }
        );
      }

      const isTurnstileValid = await verifyTurnstileToken(body.turnstileToken);
      if (!isTurnstileValid) {
        return NextResponse.json(
          { error: "CAPTCHA verification failed" },
          { status: 400 }
        );
      }
    }

    // Sanitize input
    const sanitizedData = {
      name: sanitizeInput(body.name),
      email: sanitizeInput(body.email),
      subject: sanitizeInput(body.subject),
      message: sanitizeInput(body.message),
    };

    // Validate form
    const validation = validateContactForm(sanitizedData);
    if (!validation.valid) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.errors },
        { status: 400 }
      );
    }

    // Send email (using your preferred service)
    // This is a placeholder - implement with your email service
    const emailResult = await sendContactEmail(sanitizedData);

    if (!emailResult.success) {
      return NextResponse.json(
        { error: "Failed to send message" },
        { status: 500 }
      );
    }

    // Log successful submission
    const auditLog = createAuditLog(
      0,
      userAgent,
      clientIP,
      "view",
      "success",
      `Contact form from ${sanitizedData.email}`
    );
    console.log("Contact form audit:", auditLog);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your message! I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}

/**
 * Send contact email via your preferred service
 * Update this with your email service (EmailJS, SendGrid, etc.)
 */
async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ success: boolean }> {
  try {
    // ✅ Option 1: Using EmailJS (recommended)
    if (process.env.EMAILJS_SERVICE_ID) {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Origin": "http://localhost:3000",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
        body: JSON.stringify({
          service_id: process.env.EMAILJS_SERVICE_ID,
          template_id: process.env.EMAILJS_TEMPLATE_ID,
          user_id: process.env.EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: data.name,
            from_email: data.email,
            to_email: process.env.CONTACT_EMAIL || "shivamkr1710@gmail.com",
            subject: data.subject,
            message: data.message,
            reply_to: data.email,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("EmailJS Error:", response.status, errorText);
      }

      return { success: response.ok };
    }

    // ✅ Option 2: Using SendGrid
    if (process.env.SENDGRID_API_KEY) {
      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [
            {
              to: [
                {
                  email: process.env.CONTACT_EMAIL || "shivamkr1710@gmail.com",
                },
              ],
              reply_to: {
                email: data.email,
                name: data.name,
              },
            },
          ],
          from: {
            email: process.env.SENDGRID_FROM_EMAIL || "noreply@portfolio.com",
            name: "Portfolio Contact Form",
          },
          subject: data.subject,
          content: [
            {
              type: "text/plain",
              value: `From: ${data.name} <${data.email}>\n\n${data.message}`,
            },
          ],
        }),
      });

      return { success: response.ok };
    }

    // ✅ Option 3: Fallback - log locally (development)
    console.log("📧 Contact Form Submission:", {
      timestamp: new Date().toISOString(),
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    return { success: true };
  } catch (error) {
    console.error("Email sending error:", error);
    return { success: false };
  }
}
