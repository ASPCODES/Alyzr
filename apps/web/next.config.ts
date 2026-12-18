import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Workspace packages ship TypeScript source; let Next compile them.
  transpilePackages: ["@alyzr/ui"],
};

export default nextConfig;
