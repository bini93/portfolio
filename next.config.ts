import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Redirect bare root to default locale via middleware,
  // but also add a static redirect as safety net.
  async redirects() {
    return [
      {
        source: "/",
        destination: "/de",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
