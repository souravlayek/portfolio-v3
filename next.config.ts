import type { NextConfig } from "next";

const BLOG_URL = "https://blog.souravlayek.com";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.microlink.io" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "assets.aceternity.com" },
    ],
  },
  // The blog moved to its own site; keep old portfolio links working.
  async redirects() {
    return [
      { source: "/blog", destination: BLOG_URL, permanent: true },
      { source: "/blog/articles", destination: BLOG_URL, permanent: true },
      { source: "/blog/:slug", destination: `${BLOG_URL}/:slug/`, permanent: true },
    ];
  },
};

export default nextConfig;
