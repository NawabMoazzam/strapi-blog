import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    // domains:["localhost"],
    remotePatterns: [new URL('https://jolly-flame-2138b8d190.media.strapiapp.com/**')],
  },
};

export default nextConfig;
