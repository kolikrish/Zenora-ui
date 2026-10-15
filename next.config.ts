import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/charts",
        destination: "/components",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
