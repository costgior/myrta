import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Wordmark. Replace with an SVG logo file when the brand identity is final. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex flex-col items-center leading-none", className)} aria-label={`${siteConfig.name} — Αρχική`}>
      <span className="font-display text-[26px] tracking-[0.32em] pl-[0.32em] sm:text-[30px]">{siteConfig.name}</span>
      <span className="mt-1 text-[9px] tracking-[0.42em] pl-[0.42em] opacity-80">ATELIER · ΛΑΡΙΣΑ</span>
    </Link>
  );
}
