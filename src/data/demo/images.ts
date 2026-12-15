/**
 * DEMO PHOTOGRAPHY — royalty-free images from Unsplash (https://unsplash.com/license).
 * Replace with your own product photography before going live.
 */
const BASE = "https://images.unsplash.com/photo-";

/** Full frame image. */
export function unsplash(id: string): string {
  return `${BASE}${id}`;
}

/**
 * A close-up "detail" view of the same photograph, cropped by the Unsplash CDN
 * around a focal point. Used as an extra gallery angle for demo products.
 */
export function unsplashDetail(id: string, x = 0.5, y = 0.45, zoom = 1.8): string {
  return `${BASE}${id}?crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&ratio=1.333`;
}
