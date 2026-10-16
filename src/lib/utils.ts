import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path = "/") {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return new URL(path, base).toString();
}

/** Day number and short weekday for an ISO date, in UTC so server and browser always agree. */
export function dateBadge(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return {
    day: String(d.getUTCDate()),
    weekday: d.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
  };
}

/** Trims text to a search-friendly length without cutting a word in half. */
export function trimDescription(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "") + ".";
}

/** Shortens a headline for the browser tab and search results: cuts at a colon, comma or word boundary. */
export function trimTitle(text: string, max = 46) {
  const first = text.split(/[:,?]/)[0].trim();
  const base = first.length >= 20 ? first : text;
  if (base.length <= max) return base;
  const cut = base.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" "));
}
