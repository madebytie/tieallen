import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,
  // CaseStudyMedia checks files in /public with fs.existsSync, which makes
  // file tracing copy all of /public (700+ MB of video) into every server
  // function and breaks Vercel's 250 MB limit. /public is served from the CDN
  // and the case-study pages are prerendered, so functions never need it.
  outputFileTracingExcludes: {
    "*": ["public/**/*"],
  },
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
