import { discountPercent, formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export function Price({ price, compareAt, className, size = "sm" }: { price: number; compareAt?: number; className?: string; size?: "sm" | "lg" }) {
  const off = discountPercent(price, compareAt);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2", size === "lg" ? "text-lg" : "text-[13px]", className)}>
      {off !== null && compareAt ? (
        <>
          <span className="sr-only">Τιμή έκπτωσης:</span>
          <span className="font-semibold text-sale">{formatPrice(price)}</span>
          <span className="sr-only">Αρχική τιμή:</span>
          <s className="text-muted">{formatPrice(compareAt)}</s>
          <span className="text-sale text-[0.85em]">−{off}%</span>
        </>
      ) : (
        <span className="font-medium">{formatPrice(price)}</span>
      )}
    </p>
  );
}
