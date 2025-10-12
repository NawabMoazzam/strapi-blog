import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    remotePatterns: [new URL('https://bold-chicken-0832cb62fe.media.strapiapp.com/**')],
  },
};

export default nextConfig;
