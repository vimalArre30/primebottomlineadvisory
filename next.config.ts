import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links from when the page lived at primebottomline.vc/advisory
  async redirects() {
    return [
      { source: "/articles", destination: "/notes", permanent: true },
      { source: "/articles/:slug", destination: "/notes/:slug", permanent: true },
      { source: "/advisory", destination: "/", permanent: true },
      { source: "/advisory/privacy", destination: "/privacy", permanent: true }
    ];
  }
};

export default nextConfig;
