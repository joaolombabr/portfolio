import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/pt",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;