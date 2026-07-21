import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
    const headers = new Headers(request.headers);
    const response = NextResponse.next({
        request: {
            headers: headers,
        },
    });

    // Security Headers
    // Prevent MIME Sniffing
    response.headers.set('X-Content-Type-Options', 'nosniff');

    // Prevent Clickjacking
    response.headers.set('X-Frame-Options', 'DENY');

    // Strict Referrer Policy
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

    // Permissions Policy (Limit access to features)
    response.headers.set(
        'Permissions-Policy',
        'camera=(), microphone=(), geolocation=(), browsing-topics=()'
    );

    // Content Security Policy (Enhanced)
    // Allows scripts from self and unsafe-inline/eval (needed for Next.js hydrations sometimes)
    // In a stricter environment, you'd use nonces.
    const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' https://va.vercel-scripts.com https://challenges.cloudflare.com;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://challenges.cloudflare.com;
    img-src 'self' blob: data: https://*;
    font-src 'self' https://fonts.gstatic.com;
    frame-src https://challenges.cloudflare.com;
    connect-src 'self' https://api.emailjs.com https://challenges.cloudflare.com;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
  `;

    response.headers.set('Content-Security-Policy', cspHeader.replace(/\s{2,}/g, ' ').trim());

    // HTTP Strict Transport Security (HSTS)
    response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

    // Prevent cross-site request forgery attacks
    response.headers.set('X-XSS-Protection', '1; mode=block');

    // Additional security headers
    response.headers.set('X-Permitted-Cross-Domain-Policies', 'none');

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
