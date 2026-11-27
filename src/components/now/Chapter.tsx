import type { ReactNode } from "react";
import type { SiteContent, WeekSlot } from "@/content/site";
import { NowTag } from "./NowTag";

const GEL: Record<WeekSlot, string> = {
  mon: "gel-0",
  build: "gel-1",
  thu: "gel-2",
  friAm: "gel-0",
  friPm: "gel-1",
  weekend: "gel-2",
};

/**
 * One moment of the week. The day is set huge in its gel colour, like a
 * scene card held up on stage; the systems for that moment follow.
 */
export function Chapter({ t, slot, children }: { t: SiteContent; slot: WeekSlot; children: ReactNode }) {
  const w = t.now.week.find((x) => x.id === slot);
  if (!w) return null;
  return (
    <div id={slot} className={`chapter ${GEL[slot]}`}>
      <div className="container chapter-head">
        <p className="chapter-day">
          {w.day}
          <NowTag slot={slot} label={t.now.here} />
        </p>
        <p className="chapter-title">{w.title}</p>
        <p className="chapter-body">{w.body}</p>
      </div>
      {children}
    </div>
  );
}
