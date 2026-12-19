import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep output tracing inside this Next.js project, not a parent lockfile directory.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
