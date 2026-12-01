import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // `STATIC_EXPORT=1 npm run build` produces a plain HTML export in /out.
  // Normal `npm run build` keeps full Next.js features for Vercel.
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  images: {
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
