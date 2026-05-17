import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/work/", destination: "/work/index.html" },
        { source: "/studio/", destination: "/studio/index.html" },
        { source: "/news/", destination: "/news/index.html" },
        { source: "/contact/", destination: "/contact/index.html" },
        { source: "/lets-talk/", destination: "/lets-talk/index.html" },
      ],
    };
  },
};

export default nextConfig;
