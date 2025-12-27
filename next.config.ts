import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',  // <--- YE LINE SABSE ZAROORI HAI
  images: {
    unoptimized: true,
  },
  basePath: "/mustaqueem-dev.github.io"
};

export default nextConfig;
