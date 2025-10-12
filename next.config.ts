import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'bold-chicken-0832cb62fe.strapiapp.com',
        port: '',
        pathname: '/uploads/**', // This allows all images in the uploads folder
      },
      // You can add more patterns for other domains here
    ],
  },
};

export default nextConfig;
