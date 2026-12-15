import { FREE_SHIPPING_THRESHOLD } from "@/config/site";
import { formatPrice } from "@/lib/format";

export function FreeShippingProgress({ subtotal }: { subtotal: number }) {
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  return (
    <div>
      <p className="text-[13px] text-charcoal">
        {remaining > 0 ? (
          <>
            Προσθέστε ακόμη <strong className="font-semibold">{formatPrice(remaining)}</strong> για δωρεάν αποστολή.
          </>
        ) : (
          <>Η παραγγελία σας έχει <strong className="font-semibold">δωρεάν αποστολή</strong>.</>
        )}
      </p>
      <div className="mt-2 h-[3px] w-full bg-sand" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Πρόοδος για δωρεάν αποστολή">
        <div className="h-full bg-ink transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
