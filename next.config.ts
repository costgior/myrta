import type { NextConfig } from "next";

/**
 * Two deployment modes:
 * - default (Vercel / `npm start`): full server with API routes (src/app/api/**\/route.api.ts).
 * - GitHub Pages (`npm run build:pages`): static HTML export served from /<repo>.
 *   API routes are skipped and the same demo logic runs in the browser
 *   (see src/lib/services/client.ts).
 */
const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // `route.api.ts` files are only picked up in server mode.
  pageExtensions: isStatic ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  ...(isStatic && { output: "export", trailingSlash: true, basePath: basePath || undefined }),
  images: {
    // Images are resized by their CDN (Unsplash today, your storage/CDN later).
    // See src/lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default nextConfig;
