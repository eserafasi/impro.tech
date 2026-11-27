"use client";

import type { Locale, SiteContent } from "@/content/site";
import { bogotaClock, slotAt } from "@/lib/now";
import { useNow } from "./useNow";

/**
 * "It's Thursday, 3:12 p.m. in Bogotá. Right now: this week's changes are
 * going live." Rendered from the visitor's real clock, in Bogotá time.
 * Before hydration (and without JS) it shows the timeless fallback line in
 * the same reserved space, so nothing shifts.
 */
export function NowLine({ t, lang, initial }: { t: SiteContent["now"]; lang: Locale; initial?: string }) {
  const now = useNow(initial);
  if (!now) {
    return (
      <div className="nowline" aria-live="off">
        <p className="nowline-clock">
          {t.fallback}
          <span className="nowline-activity">&nbsp;</span>
        </p>
      </div>
    );
  }
  const { day, time: rawTime } = bogotaClock(now, lang);
  // Keep "3:12 p. m." on one line.
  const time = rawTime.replace(/\s/g, "\u00a0");
  const slot = t.week.find((w) => w.id === slotAt(now));
  return (
    <div className="nowline">
      <p className="nowline-clock">
        {t.clock.replace("{day}", day).replace("{time}", time)}
        <span className="nowline-activity">
          <span className="nowline-label">{t.rightNow}</span> {slot?.now}
        </span>
      </p>
    </div>
  );
}
