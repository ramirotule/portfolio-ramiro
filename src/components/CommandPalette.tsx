import { ArrowRight, Download, FileText, Globe, Moon, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CV_FILES, PROFILE } from "../content/data";
import { useLang } from "../lib/i18n";

interface Item {
  id: string;
  label: string;
  group: "nav" | "action";
  icon: typeof ArrowRight;
  run: () => void;
  /** Extra text matched by the search but not displayed. */
  keywords?: string;
}

export default function CommandPalette({ open, onClose, onToggleTheme }: { open: boolean; onClose: () => void; onToggleTheme: () => void }) {
  const { lang, t, to, alternatePath } = useLang();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const items = useMemo<Item[]>(() => {
    const go = (path: string) => () => navigate(path);
    const nav: Item[] = [
      { id: "home", label: t.nav.home, group: "nav", icon: ArrowRight, run: go(to("/")) },
      { id: "projects", label: t.nav.projects, group: "nav", icon: ArrowRight, run: go(to("/projects")) },
      { id: "experience", label: t.nav.experience, group: "nav", icon: ArrowRight, run: go(to("/experience")) },
      { id: "expertise", label: t.nav.expertise, group: "nav", icon: ArrowRight, run: go(to("/expertise")) },
      { id: "about", label: t.nav.about, group: "nav", icon: ArrowRight, run: go(to("/about")) },
      { id: "contact", label: t.nav.contact, group: "nav", icon: ArrowRight, run: go(to("/contact")) },
      ...Object.entries(t.caseStudies.items).map(([slug, cs]) => ({
        id: `cs-${slug}`,
        label: `${t.nav.caseStudies}: ${cs.title}`,
        group: "nav" as const,
        icon: FileText,
        keywords: `${cs.subtitle} ${cs.kind} ${slug}`,
        run: go(to(`/case-studies/${slug}`)),
      })),
    ];
    const actions: Item[] = [
      ...t.cv.variants.map((v) => ({
        id: `cv-${v.id}`,
        label: `${t.nav.downloadCv}: ${v.label}`,
        group: "action" as const,
        icon: Download,
        run: () => window.open(CV_FILES[lang][v.id], "_blank", "noopener"),
      })),
      { id: "lang", label: t.command.switchLanguage, group: "action", icon: Globe, run: go(alternatePath) },
      { id: "theme", label: t.command.theme, group: "action", icon: Moon, run: onToggleTheme },
      { id: "linkedin", label: "LinkedIn", group: "action", icon: ArrowRight, run: () => window.open(PROFILE.linkedin, "_blank", "noopener") },
      { id: "github", label: "GitHub", group: "action", icon: ArrowRight, run: () => window.open(PROFILE.github, "_blank", "noopener") },
    ];
    return [...nav, ...actions];
  }, [t, to, lang, alternatePath, navigate, onToggleTheme]);

  const q = query.trim().toLowerCase();
  const filtered = items.filter((i) => `${i.label} ${i.keywords ?? ""}`.toLowerCase().includes(q));

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => previous?.focus();
  }, [open]);

  if (!open) return null;

  const runItem = (item: Item | undefined) => {
    if (!item) return;
    item.run();
    setQuery("");
    setActive(0);
    onClose();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(filtered[active]);
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  const groups: { key: Item["group"]; title: string }[] = [
    { key: "nav", title: t.command.navigation },
    { key: "action", title: t.command.actions },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.commandHint}
        className="card w-full max-w-lg overflow-hidden shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="text-subtle" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder={t.command.placeholder}
            aria-label={t.command.placeholder}
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
            aria-controls="cmd-list"
            role="combobox"
            aria-expanded="true"
            className="h-12 w-full bg-transparent text-sm text-fg placeholder:text-subtle focus:outline-none"
          />
          <kbd className="chip">Esc</kbd>
        </div>
        <ul id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-subtle">{t.command.empty}</li>}
          {groups.map(({ key, title }) => {
            const groupItems = filtered.filter((i) => i.group === key);
            if (!groupItems.length) return null;
            return (
              <li key={key} role="presentation">
                <p className="px-3 pt-2 pb-1 text-[11px] font-mono uppercase tracking-wider text-subtle">{title}</p>
                <ul role="presentation">
                  {groupItems.map((item) => {
                    const index = filtered.indexOf(item);
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.id}
                        id={`cmd-${item.id}`}
                        role="option"
                        aria-selected={index === active}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => runItem(item)}
                        className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm ${index === active ? "bg-accent-soft text-fg" : "text-muted"}`}
                      >
                        <Icon size={15} aria-hidden="true" />
                        {item.label}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
