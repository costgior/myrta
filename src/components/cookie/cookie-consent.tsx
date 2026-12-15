"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { Sheet } from "@/components/ui/sheet";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { caps } from "@/lib/format";

export interface ConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decidedAt: string;
  version: 1;
}

interface ConsentContext {
  consent: ConsentState | null;
  openPreferences: () => void;
}

const Ctx = createContext<ConsentContext>({ consent: null, openPreferences: () => {} });

/** Read current consent anywhere (e.g. before loading analytics scripts). */
export const useCookieConsent = () => useContext(Ctx);

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [draft, setDraft] = useState({ analytics: false, marketing: false });

  useEffect(() => {
    const saved = readStorage<ConsentState | null>(STORAGE_KEYS.consent, null);
    if (saved?.version === 1) setConsent(saved);
    setLoaded(true);
  }, []);

  const save = useCallback((analytics: boolean, marketing: boolean) => {
    const next: ConsentState = { necessary: true, analytics, marketing, decidedAt: new Date().toISOString(), version: 1 };
    writeStorage(STORAGE_KEYS.consent, next);
    setConsent(next);
    setPrefsOpen(false);
  }, []);

  const openPreferences = useCallback(() => {
    setDraft({ analytics: consent?.analytics ?? false, marketing: consent?.marketing ?? false });
    setPrefsOpen(true);
  }, [consent]);

  return (
    <Ctx.Provider value={{ consent, openPreferences }}>
      {children}

      {loaded && !consent && !prefsOpen && (
        <div role="region" aria-label="Συγκατάθεση cookies" className="fixed inset-x-3 bottom-3 z-[55] animate-slide-up border border-sand bg-paper p-5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.25)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md">
          <p className="font-display text-xl">Σεβόμαστε το απόρρητό σας</p>
          <p className="mt-2 text-[13px] leading-relaxed text-charcoal">
            Χρησιμοποιούμε απαραίτητα cookies για τη λειτουργία του καταστήματος (π.χ. καλάθι). Με τη συγκατάθεσή σας, θα
            χρησιμοποιούμε και cookies στατιστικών και marketing. Μάθετε περισσότερα στην{" "}
            <Link href="/privacy" className="underline underline-offset-2">Πολιτική Απορρήτου</Link>.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => save(false, false)} className="btn btn-outline h-11 px-3">{caps("Απόρριψη")}</button>
            <button type="button" onClick={() => save(true, true)} className="btn btn-primary h-11 px-3">{caps("Αποδοχή όλων")}</button>
          </div>
          <button type="button" onClick={openPreferences} className="mt-3 w-full text-center text-[13px] underline underline-offset-4">
            Προτιμήσεις cookies
          </button>
        </div>
      )}

      <Sheet open={prefsOpen} onClose={() => setPrefsOpen(false)} title="Προτιμήσεις cookies" side="center"
        footer={
          <div className="grid grid-cols-2 gap-2 p-5">
            <button type="button" onClick={() => save(false, false)} className="btn btn-outline px-3">{caps("Απόρριψη όλων")}</button>
            <button type="button" onClick={() => save(draft.analytics, draft.marketing)} className="btn btn-primary px-3">{caps("Αποθήκευση")}</button>
          </div>
        }
      >
        <div className="divide-y divide-sand px-5">
          <ConsentRow title="Απαραίτητα" text="Απαιτούνται για βασικές λειτουργίες, όπως το καλάθι, η λίστα επιθυμιών και η αποθήκευση των επιλογών σας. Δεν μπορούν να απενεργοποιηθούν." checked disabled />
          <ConsentRow title="Στατιστικά" text="Μας βοηθούν να καταλάβουμε πώς χρησιμοποιείται το κατάστημα, ώστε να το βελτιώνουμε. Κανένα εργαλείο στατιστικών δεν είναι ενεργό ακόμη." checked={draft.analytics} onChange={(v) => setDraft((d) => ({ ...d, analytics: v }))} />
          <ConsentRow title="Marketing" text="Χρησιμοποιούνται για εξατομικευμένες διαφημίσεις σε άλλες πλατφόρμες. Κανένα εργαλείο marketing δεν είναι ενεργό ακόμη." checked={draft.marketing} onChange={(v) => setDraft((d) => ({ ...d, marketing: v }))} />
        </div>
      </Sheet>
    </Ctx.Provider>
  );
}

function ConsentRow({ title, text, checked, disabled, onChange }: { title: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <label className="flex items-start justify-between gap-6 py-5">
      <span>
        <span className="block text-[14px] font-semibold">{title}</span>
        <span className="mt-1 block text-[13px] leading-relaxed text-muted">{text}</span>
      </span>
      <span className="relative mt-1 inline-flex shrink-0">
        <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} className="peer sr-only" />
        <span className="h-6 w-11 rounded-full bg-stone transition-colors peer-checked:bg-ink peer-disabled:opacity-60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink" />
        <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-paper transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}

export function CookieSettingsLink() {
  const { openPreferences } = useCookieConsent();
  return (
    <button type="button" onClick={openPreferences} className="link-hover text-charcoal">
      Ρυθμίσεις cookies
    </button>
  );
}
