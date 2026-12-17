import { createContext, useContext, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { en } from "../content/en";
import { es } from "../content/es";
import type { Content, Lang } from "../content/types";
import { localize, stripLang } from "./paths";

const CONTENT: Record<Lang, Content> = { en, es };

interface LangValue {
  lang: Lang;
  t: Content;
  /** Prefixes an app path ("/projects") with the current language. */
  to: (path: string) => string;
  /** The current page in the other language. */
  alternatePath: string;
}

const LangContext = createContext<LangValue | null>(null);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { pathname } = useLocation();
  const base = stripLang(pathname);
  const value: LangValue = {
    lang,
    t: CONTENT[lang],
    to: (path) => localize(path, lang),
    alternatePath: localize(base, lang === "en" ? "es" : "en"),
  };
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang(): LangValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
