import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PROFILE } from "../content/data";
import { useLang } from "./i18n";
import { localize, stripLang } from "./paths";

function setMeta(selector: string, attr: "content" | "href", value: string, create: () => HTMLElement) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const link = (rel: string, hreflang?: string) => () => {
  const el = document.createElement("link");
  el.rel = rel;
  if (hreflang) el.hreflang = hreflang;
  return el;
};

const meta = (key: "name" | "property", value: string) => () => {
  const el = document.createElement("meta");
  el.setAttribute(key, value);
  return el;
};

/** Updates title, description, canonical and hreflang links for the current page. */
export function useDocumentMeta(pageTitle?: string, description?: string) {
  const { lang, t } = useLang();
  const { pathname } = useLocation();

  useEffect(() => {
    const title = pageTitle ? `${pageTitle} · ${PROFILE.name}` : t.meta.title;
    const desc = description ?? t.meta.description;
    const base = stripLang(pathname);
    document.title = title;
    document.documentElement.lang = lang;
    setMeta('meta[name="description"]', "content", desc, meta("name", "description"));
    setMeta('meta[property="og:title"]', "content", title, meta("property", "og:title"));
    setMeta('meta[property="og:description"]', "content", desc, meta("property", "og:description"));
    setMeta('meta[property="og:url"]', "content", PROFILE.site + pathname, meta("property", "og:url"));
    setMeta('meta[property="og:locale"]', "content", lang === "es" ? "es_AR" : "en_US", meta("property", "og:locale"));
    setMeta('link[rel="canonical"]', "href", PROFILE.site + pathname, link("canonical"));
    setMeta('link[rel="alternate"][hreflang="en"]', "href", PROFILE.site + localize(base, "en"), link("alternate", "en"));
    setMeta('link[rel="alternate"][hreflang="es"]', "href", PROFILE.site + localize(base, "es"), link("alternate", "es"));
    setMeta('link[rel="alternate"][hreflang="x-default"]', "href", PROFILE.site + localize(base, "en"), link("alternate", "x-default"));
  }, [lang, pathname, pageTitle, description, t]);
}
