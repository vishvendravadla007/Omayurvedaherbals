import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  images: {
    formats: ["image/webp"],
    qualities: [70, 75, 82, 85, 90],
  },
};

export default nextConfig;
