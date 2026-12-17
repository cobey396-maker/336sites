import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // postgres.js opens raw TCP sockets, so keep it out of the server bundle.
  serverExternalPackages: ["postgres"],
};

export default nextConfig;
