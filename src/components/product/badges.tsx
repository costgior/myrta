import type { Badge } from "@/lib/types";
import { cn } from "@/lib/cn";

const LABELS: Record<Badge, string> = { new: "ΝΕΟ", sale: "ΕΚΠΤΩΣΗ", bestseller: "BEST SELLER" };

export function ProductBadges({ badges, className }: { badges: Badge[]; className?: string }) {
  if (!badges.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {badges.map((badge) => (
        <li
          key={badge}
          className={cn(
            "px-2 py-1 text-[10px] font-semibold tracking-[0.14em]",
            badge === "sale" ? "bg-sale text-paper" : badge === "new" ? "bg-paper text-ink" : "bg-ink text-paper"
          )}
        >
          {LABELS[badge]}
        </li>
      ))}
    </ul>
  );
}
