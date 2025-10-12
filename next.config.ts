import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  
  // Allow images from localhost
  images: {
    domains: ["localhost","https://bold-chicken-0832cb62fe.strapiapp.com"],
  },
};

export default nextConfig;
