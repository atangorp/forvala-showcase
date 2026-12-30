import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "forvala.vercel.app",
          },
        ],
        destination: "https://www.forvala.me/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
