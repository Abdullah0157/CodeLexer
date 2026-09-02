import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a self-contained server (.next/standalone/server.js) for the
  // Docker image, so the runner needs no node_modules install.
  output: "standalone",
};

export default nextConfig;
