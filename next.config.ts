import type { NextConfig } from "next";

const authApiUrl = process.env.AUTH_API_URL ?? "http://127.0.0.1:3001";

const nextConfig: NextConfig = {
  agentRules: false,
  output: "standalone",
  turbopack: { root: process.cwd() },
  experimental: { agentUpgrade: false },
  async rewrites() {
    return [
      {
        source: "/api/auth/:path*",
        destination: `${authApiUrl}/api/auth/:path*`,
      },
    ];
  },
};

export default nextConfig;
