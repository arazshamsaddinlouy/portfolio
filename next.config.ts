import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Vercel manages its own tracing root. Override only in local builds.
  outputFileTracingRoot: process.env.VERCEL ? undefined : process.cwd(),
};

export default nextConfig;
