import type { Lang } from "../content/types";

/** "/es/projects" -> "/projects"; English paths are unprefixed. */
export function stripLang(pathname: string): string {
  if (pathname === "/es") return "/";
  return pathname.startsWith("/es/") ? pathname.slice(3) : pathname;
}

export function localize(path: string, lang: Lang): string {
  if (lang === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}
