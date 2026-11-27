"use client";

import type { SiteContent } from "@/content/site";
import { slotAt } from "@/lib/now";
import { useNow } from "./useNow";

/**
 * The week as a strip of six moments. The moment it is right now in Bogotá
 * lights up with a "You are here" tag (absolutely positioned: no layout shift).
 */
export function Week({ t }: { t: SiteContent["now"] }) {
  const now = useNow();
  const current = now ? slotAt(now) : null;
  return (
    <ol className="week">
      {t.week.map((w, i) => {
        const isNow = w.id === current;
        return (
          <li key={w.id} className={`week-slot gel-${i % 3}`} data-now={isNow || undefined}>
            <a href={`#${w.id}`} className="week-link" aria-current={isNow ? "time" : undefined}>
              {isNow && <span className="week-here">{t.here}</span>}
              <span className="week-day">{w.day}</span>
              <span className="week-title">{w.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
