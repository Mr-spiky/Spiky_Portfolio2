/**
 * Security Utilities
 * - Email obfuscation
 * - Input sanitization
 * - Certificate verification
 */

/**
 * Obfuscate email address to prevent bot harvesting
 * @example
 * "john@example.com" → "john@examp...com"
 */
export function obfuscateEmail(email: string): string {
  const [name, domain] = email.split("@");
  const nameStart = name.substring(0, Math.ceil(name.length / 2));
  return `${nameStart}***@${domain}`;
}

/**
 * Create clickable email with obfuscation in UI
 */
export function createSafeEmailLink(email: string): {
  display: string;
  href: string;
} {
  return {
    display: obfuscateEmail(email),
    href: `mailto:${email}`,
  };
}

/**
 * Sanitize user input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove HTML brackets
    .replace(/javascript:/gi, "") // Remove javascript protocol
    .replace(/on\w+\s*=/gi, "") // Remove event handlers
    .trim();
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generate certificate download hash for verification
 */
export function generateCertificateHash(
  certificateId: number,
  timestamp: number
): string {
  // Simple hash generation (in production, use crypto)
  const data = `${certificateId}-${timestamp}`;
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(16);
}

/**
 * Create certificate verification code
 */
export function createCertificateVerificationCode(certificateId: number): string {
  const timestamp = Date.now();
  const hash = generateCertificateHash(certificateId, timestamp);
  return `CERT-${certificateId}-${hash}`;
}

/**
 * Check if certificate download attempt is suspicious
 */
export function isSuspiciousDownloadAttempt(
  userAgent: string,
  requestsPerHour: number
): boolean {
  // Flag bot user agents
  const botPatterns = [
    /bot/i,
    /crawler/i,
    /spider/i,
    /scraper/i,
    /curl/i,
    /wget/i,
  ];

  const isBot = botPatterns.some((pattern) => pattern.test(userAgent));
  const excessiveRequests = requestsPerHour > 10;

  return isBot || excessiveRequests;
}

/**
 * Rate limit helper for API endpoints
 */
export function createRateLimitKey(
  type: string,
  identifier: string
): string {
  return `ratelimit:${type}:${identifier}`;
}

/**
 * Validate form submission
 */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  turnstileToken?: string;
}

export function validateContactForm(data: ContactFormData): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Name validation
  if (!data.name || data.name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long");
  }
  if (data.name.length > 100) {
    errors.push("Name must be less than 100 characters");
  }

  // Email validation
  if (!data.email || !isValidEmail(data.email)) {
    errors.push("Please provide a valid email address");
  }

  // Subject validation
  if (!data.subject || data.subject.trim().length < 3) {
    errors.push("Subject must be at least 3 characters long");
  }
  if (data.subject.length > 200) {
    errors.push("Subject must be less than 200 characters");
  }

  // Message validation
  if (!data.message || data.message.trim().length < 10) {
    errors.push("Message must be at least 10 characters long");
  }
  if (data.message.length > 5000) {
    errors.push("Message must be less than 5000 characters");
  }

  // Check for spam patterns
  const spamPatterns = [
    /viagra|casino|lottery|prize/gi,
    /click here|buy now|limited offer/gi,
    /https?:\/\/[^\s]{50,}/gi, // Suspiciously long URLs
  ];

  let messageHasSpam = false;
  for (const pattern of spamPatterns) {
    if (pattern.test(data.message) || pattern.test(data.subject)) {
      messageHasSpam = true;
      break;
    }
  }

  if (messageHasSpam) {
    errors.push("Message contains suspicious content");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Generate audit log entry for certificate download
 */
export interface AuditLogEntry {
  timestamp: string;
  certificateId: number;
  userAgent: string;
  ipAddress: string;
  action: "download" | "view" | "share";
  status: "success" | "blocked" | "suspicious";
  reason?: string;
}

export function createAuditLog(
  certificateId: number,
  userAgent: string,
  ipAddress: string,
  action: "download" | "view" | "share",
  status: "success" | "blocked" | "suspicious",
  reason?: string
): AuditLogEntry {
  return {
    timestamp: new Date().toISOString(),
    certificateId,
    userAgent,
    ipAddress,
    action,
    status,
    reason,
  };
}
