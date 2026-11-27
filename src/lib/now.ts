import type { Locale, WeekSlot } from "@/content/site";
import { htmlLang } from "@/lib/i18n";

/** Bogotá is UTC-5 all year (no daylight saving). */
const BOGOTA = "America/Bogota";

/** Which moment of the im-pro.tech week a date falls in, in Bogotá time. */
export function slotAt(date: Date): WeekSlot {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BOGOTA,
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);

  switch (weekday) {
    case "Mon":
      return "mon";
    case "Tue":
    case "Wed":
      return "build";
    case "Thu":
      return "thu";
    case "Fri":
      return hour < 18 ? "friAm" : "friPm";
    default:
      return "weekend";
  }
}

/** "jueves" / "Thursday" and "3:12 p. m." / "3:12 PM" in Bogotá time. */
export function bogotaClock(date: Date, locale: Locale) {
  const tag = htmlLang[locale];
  const day = new Intl.DateTimeFormat(tag, { timeZone: BOGOTA, weekday: "long" }).format(date);
  const time = new Intl.DateTimeFormat(tag, { timeZone: BOGOTA, hour: "numeric", minute: "2-digit" }).format(date);
  return { day, time };
}
