/**
 * Custom next/image loader.
 * - Unsplash (demo photography): resized & converted to modern formats by the Unsplash CDN.
 * - Local images in /public: served as-is.
 * When you move to your own storage (e.g. S3 + CloudFront, Cloudinary, Supabase Storage),
 * add a branch here that maps width/quality to that provider's URL parameters.
 */
type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    // Optional `ratio` (height / width) lets the CDN crop to the final aspect ratio.
    const ratio = Number(url.searchParams.get("ratio"));
    url.searchParams.delete("ratio");
    if (ratio > 0) url.searchParams.set("h", String(Math.round(width * ratio)));
    return url.toString();
  }
  return src;
}
