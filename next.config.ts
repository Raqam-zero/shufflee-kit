import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/api/export-nextjs": [
      "./package.json",
      "./next.config.ts",
      "./tsconfig.json",
      "./tailwind.config.ts",
      "./postcss.config.mjs",
      "./eslint.config.mjs",
      "./src/app/layout.tsx",
      "./src/app/globals.css",
      "./src/types/shufflekit.ts",
      "./src/lib/tokens.ts",
      "./src/context/**/*",
      "./src/components/canvas/CanvasScrollContext.tsx",
      "./src/components/sections/**/*",
      "./src/components/strongx/**/*",
      "./src/components/heavyset/**/*",
      "./src/components/reprepublic/**/*",
      "./src/components/shift/**/*",
      "./src/components/navbars/**/*",
    ],
  },
};

export default nextConfig;
