import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 95], // Add custom quality 95 for high-quality images
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
