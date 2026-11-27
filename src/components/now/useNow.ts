"use client";

import { useEffect, useState } from "react";

/**
 * The current time, refreshed every 30 seconds. Starts from `initial` (the
 * server's request time) when given, otherwise `null` until mounted, so the
 * server render and the first client render always match.
 */
export function useNow(initial?: string): Date | null {
  // With a server-rendered instant, the first client render matches the HTML.
  const [now, setNow] = useState<Date | null>(() => (initial ? new Date(initial) : null));
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30_000);
    const onVisible = () => document.visibilityState === "visible" && tick();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return now;
}
