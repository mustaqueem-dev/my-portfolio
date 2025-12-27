import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',  // Static HTML generate karne ke liye
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
