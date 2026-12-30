import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hasil build berupa berkas statis di folder out/, siap dilayani Nginx.
  output: "export",
  images: { unoptimized: true },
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
