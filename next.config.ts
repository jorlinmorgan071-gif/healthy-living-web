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
  // The sandbox preview panel serves the dev server through a proxied
  // *.space-z.ai origin — allow it to request /_next/* dev assets so chunks,
  // HMR and client navigation never get blocked cross-origin.
  allowedDevOrigins: ["*.space-z.ai"],
  async rewrites() {
    if (!adminProxy) return [];
    return [
      { source: "/admin-portal", destination: `${adminProxy}/admin-portal` },
      { source: "/admin-portal/:path*", destination: `${adminProxy}/admin-portal/:path*` },
    ];
  },
};

export default nextConfig;
