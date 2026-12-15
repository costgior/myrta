"use client";

import { useStore } from "@/components/providers/store-provider";

export function Toast() {
  const { toast } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
      {toast && <p className="animate-slide-up bg-ink px-5 py-3 text-[13px] text-paper shadow-lg">{toast}</p>}
    </div>
  );
}
