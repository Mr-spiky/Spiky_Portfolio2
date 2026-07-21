"use client";

// Configuration - easily adjustable
const CONFIG = {
  watermarkOpacity: 0.03, // 3% - visible in print/screenshots but not intrusive
  watermarkText: "VERIFIED",
  watermarkRotation: 45,
  allowContextMenu: true, // User-friendly: allow right-click
};

interface CertificateProtectionProps {
  certificateId: number;
  certificateTitle: string;
  children: React.ReactNode;
}

/**
 * Certificate protection wrapper component - DISPLAY ONLY
 * 
 * Features:
 * - ✅ Display certificates with watermark protection
 * - ✅ Show "Verified" badge on card (front side)
 * - ✅ Flip card to see verification details (back side)
 * - ✅ Subtle watermark visible when printed/shared
 * - ✅ No security-sensitive download functionality
 * 
 * UX Philosophy: Clean display with verification transparency
 */
export function CertificateProtection({
  certificateId,
  certificateTitle,
  children,
}: CertificateProtectionProps) {
  return (
    <div className="relative">
      {children}

      {/* Subtle Watermark - Visible when printed/shared but not intrusive */}
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
        style={{ opacity: CONFIG.watermarkOpacity }}
      >
        <div
          className="text-center"
          style={{
            transform: `rotate(${CONFIG.watermarkRotation}deg)`,
            fontSize: "48px",
            fontWeight: "bold",
            color: "#6b7280",
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          {CONFIG.watermarkText}
        </div>
      </div>
    </div>
  );
}
