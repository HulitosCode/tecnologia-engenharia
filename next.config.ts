import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // next16 default 14400 (4h) causa imagens substituidas nao aparecerem;
    // 60s = comportamento pre-16, revalida rapido apos substituir ficheiros
    minimumCacheTTL: 60,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
