import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/changelog", destination: "/corrections", permanent: false }];
  },
};

export default nextConfig;
