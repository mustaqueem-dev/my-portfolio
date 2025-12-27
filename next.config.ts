import type { NextConfig } from "next";

// Yahan apne repo ka naam likho (bina slash ke)
const repoName = "mustaqueem-dev.github.io"; 

const nextConfig: NextConfig = {
  output: 'export',
  
  
  basePath: process.env.NODE_ENV === 'production' ? `/${repoName}` : '',
  
  images: {
    unoptimized: true,
  },
};

export default nextConfig;