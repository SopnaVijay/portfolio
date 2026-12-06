import type { NextConfig } from "next";

// A fully static one-page site: Cache Components / partial prefetching add nothing
// here, so they're left off and every route is prerendered at build time.
const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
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
