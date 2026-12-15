"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  const messages = siteConfig.announcements;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (messages.length < 2 || paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % messages.length), 5000);
    return () => clearInterval(t);
  }, [messages.length, paused]);

  if (!messages.length) return null;
  const go = (d: number) => setI((n) => (n + d + messages.length) % messages.length);

  return (
    <div
      className="bg-ink text-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-x flex h-9 items-center justify-between gap-2">
        {messages.length > 1 ? (
          <button type="button" onClick={() => go(-1)} className="grid size-7 place-items-center opacity-70 hover:opacity-100" aria-label="Προηγούμενη ανακοίνωση">
            <ChevronLeft className="size-3.5" />
          </button>
        ) : <span />}
        <p key={i} className="animate-fade-in truncate text-center text-[12px] tracking-[0.04em]" aria-live="polite">
          {messages[i]}
        </p>
        {messages.length > 1 ? (
          <button type="button" onClick={() => go(1)} className="grid size-7 place-items-center opacity-70 hover:opacity-100" aria-label="Επόμενη ανακοίνωση">
            <ChevronRight className="size-3.5" />
          </button>
        ) : <span />}
      </div>
    </div>
  );
}
