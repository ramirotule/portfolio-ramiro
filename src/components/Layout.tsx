import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { PROFILE } from "../content/data";
import { useLang } from "../lib/i18n";
import { useTheme } from "../lib/theme";
import CommandPalette from "./CommandPalette";
import { GithubIcon, LinkedinIcon } from "./ui";

export default function Layout() {
  const { t, to, alternatePath, lang } = useLang();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { pathname } = useLocation();

  // Reset scroll on navigation.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = [
    { path: "/projects", label: t.nav.projects },
    { path: "/experience", label: t.nav.experience },
    { path: "/expertise", label: t.nav.expertise },
    { path: "/about", label: t.nav.about },
    { path: "/contact", label: t.nav.contact },
  ];

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm transition-colors ${isActive ? "font-medium text-accent" : "text-muted hover:text-fg"}`;

  const iconBtn = "inline-flex h-9 w-9 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg";

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-contrast">
        {t.nav.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to={to("/")} className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label={`${PROFILE.name}, ${t.nav.home}`}>
            <span className="grid h-8 w-8 place-items-center rounded-md bg-accent font-mono text-xs font-medium text-accent-contrast" aria-hidden="true">
              RT
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.path}>
                  <NavLink to={to(l.path)} className={navClass}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <button type="button" className={`${iconBtn} w-auto gap-2 px-2.5`} onClick={() => setPaletteOpen(true)} aria-label={t.nav.commandHint}>
              <Search size={16} aria-hidden="true" />
              <kbd className="hidden font-mono text-[11px] text-subtle lg:inline">⌘K</kbd>
            </button>
            <Link to={alternatePath} className={`${iconBtn} w-auto px-2.5 font-mono text-xs`} hrefLang={lang === "en" ? "es" : "en"} aria-label={t.nav.language}>
              {lang === "en" ? "ES" : "EN"}
            </Link>
            <button type="button" className={iconBtn} onClick={toggle} aria-label={t.nav.toggleTheme} aria-pressed={theme === "light"}>
              {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className={`${iconBtn} md:hidden`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line md:hidden">
            <ul className="container-page flex flex-col py-3">
              {links.map((l) => (
                <li key={l.path}>
                  <NavLink to={to(l.path)} onClick={() => setMenuOpen(false)} className={({ isActive }) => `block rounded-md px-2 py-3 text-base ${isActive ? "font-medium text-accent" : "text-muted"}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="mt-24 border-t border-line">
        <div className="container-page flex flex-col gap-4 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. {t.footer.built}
          </p>
          <ul className="flex items-center gap-4">
            <li>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-fg">
                <LinkedinIcon width={14} height={14} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-fg">
                <GithubIcon width={14} height={14} /> GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-fg">
                Email
              </a>
            </li>
          </ul>
        </div>
      </footer>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onToggleTheme={toggle} />
    </div>
  );
}
