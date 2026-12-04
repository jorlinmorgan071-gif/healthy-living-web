import type { NextConfig } from "next";

// Sandbox-only proxy: mounts the standalone admin console (a separate app on
// port 3001) at /admin-portal behind the storefront gateway. In production the
// admin console runs on its own domain and this proxy is simply absent.
const adminProxy = process.env.ADMIN_PROXY_URL;

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Hide the dev-tools badge so it never overlaps page UI in preview
  devIndicators: false,
  async rewrites() {
    if (!adminProxy) return [];
    return [
      { source: "/admin-portal", destination: `${adminProxy}/admin-portal` },
      { source: "/admin-portal/:path*", destination: `${adminProxy}/admin-portal/:path*` },
    ];
  },
};

export default nextConfig;
