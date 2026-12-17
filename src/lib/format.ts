import type { Lang } from "../content/types";

function formatMonth(value: string, lang: Lang): string {
  if (/^\d{4}$/.test(value)) return value;
  const [y, m] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, 1));
  const month = date.toLocaleDateString(lang === "es" ? "es-AR" : "en-US", { month: "short", timeZone: "UTC" }).replace(".", "");
  return `${month.charAt(0).toUpperCase()}${month.slice(1)} ${y}`;
}

export function formatRange(start: string, end: string | null, lang: Lang, present: string): string {
  return `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : present}`;
}
