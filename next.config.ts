import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images are resized by their CDN (Unsplash today, your storage/CDN later).
    // See src/lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default nextConfig;
