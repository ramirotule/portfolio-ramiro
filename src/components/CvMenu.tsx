import { ChevronDown, Download } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { CV_FILES } from "../content/data";
import { useLang } from "../lib/i18n";

/** Primary download (general CV in the current language) plus a menu with the other versions. */
export default function CvMenu({ variant = "secondary", align = "left" }: { variant?: "primary" | "secondary"; align?: "left" | "right" }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const other = lang === "en" ? "es" : "en";

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const base = variant === "primary" ? "btn-primary" : "btn-secondary";

  return (
    <div ref={ref} className="relative inline-flex">
      <a
        href={CV_FILES[lang].general}
        download
        className={`${base} rounded-r-none`}
        data-umami-event="download-cv"
        data-umami-event-version={`general-${lang}`}
      >
        <Download size={16} aria-hidden="true" />
        {t.hero.ctaCv}
      </a>
      <button
        type="button"
        className={`${base} rounded-l-none border-l px-2.5 ${variant === "primary" ? "border-accent-contrast/20" : ""}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t.cv.intro}
        onClick={() => setOpen((v) => !v)}
      >
        <ChevronDown size={16} aria-hidden="true" className={open ? "rotate-180 transition-transform" : "transition-transform"} />
      </button>
      {open && (
        <div
          id={menuId}
          className={`card absolute top-full z-50 mt-2 w-72 p-2 shadow-xl ${align === "right" ? "right-0" : "left-0"}`}
        >
          <p className="px-2 pt-1 pb-2 text-xs text-subtle">{t.cv.intro}</p>
          <ul>
            {t.cv.variants.map((v) => (
              <li key={v.id}>
                <a
                  href={CV_FILES[lang][v.id]}
                  download
                  className="flex flex-col rounded-md px-2 py-2 hover:bg-surface-2"
                  data-umami-event="download-cv"
                  data-umami-event-version={`${v.id}-${lang}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="text-sm font-medium text-fg">{v.label}</span>
                  <span className="text-xs text-subtle">{v.description}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-line pt-2">
            <a
              href={CV_FILES[other].general}
              download
              className="block rounded-md px-2 py-2 text-sm text-muted hover:bg-surface-2 hover:text-fg"
              data-umami-event="download-cv"
              data-umami-event-version={`general-${other}`}
              onClick={() => setOpen(false)}
            >
              {t.cv.otherLanguage}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
