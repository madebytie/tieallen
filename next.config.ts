import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      // Scope Architect was renamed Scope Atlas (scopeatlas.app) in November 2026.
      {
        source: "/work/scope-architect",
        destination: "/work/scope-atlas",
        permanent: true,
      },
      {
        source: "/projects/scope-architect/:path*",
        destination: "/projects/scope-atlas/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
