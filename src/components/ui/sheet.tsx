"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "right" | "bottom" | "center";
  /** Visually hide the title (still announced to screen readers). */
  hideTitle?: boolean;
  className?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/** Accessible modal panel: Escape to close, scroll lock, focus management. */
export function Sheet({ open, onClose, title, side = "right", hideTitle, className, children, footer }: SheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const position = {
    right: "inset-y-0 right-0 w-full max-w-[440px] animate-slide-in-right",
    left: "inset-y-0 left-0 w-full max-w-[420px] animate-slide-in-left",
    bottom: "inset-x-0 bottom-0 max-h-[88vh] animate-slide-up",
    center: "inset-x-4 top-1/2 -translate-y-1/2 mx-auto max-w-lg max-h-[86vh] animate-fade-in",
  }[side];

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-ink/40 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn("absolute flex flex-col bg-paper shadow-2xl outline-none", position, className)}
      >
        <div className={cn("flex items-center justify-between border-b border-sand px-5 h-16 shrink-0", hideTitle && "border-b-0")}>
          <h2 id={titleId} className={cn("font-display text-xl", hideTitle && "sr-only")}>
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 ml-auto grid size-10 place-items-center text-ink transition-opacity hover:opacity-60"
            aria-label="Κλείσιμο"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="shrink-0 border-t border-sand">{footer}</div>}
      </div>
    </div>
  );
}
