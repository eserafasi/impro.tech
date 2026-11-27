"use client";

import type { WeekSlot } from "@/content/site";
import { slotAt } from "@/lib/now";
import { useNow } from "./useNow";

/** "You are here", shown only on the chapter that is happening right now in Bogotá. */
export function NowTag({ slot, label }: { slot: WeekSlot; label: string }) {
  const now = useNow();
  if (!now || slotAt(now) !== slot) return null;
  return <span className="here-tag">{label}</span>;
}
