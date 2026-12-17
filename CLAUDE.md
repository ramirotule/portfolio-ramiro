# Portfolio — Ramiro Toulemonde

Personal site at https://www.ramirotoulemonde.com.ar. Positioning: **Senior Software Engineer · Full Stack & AI-Powered Applications**, specialized in React, React Native and TypeScript.

## Stack

Vite + React 19 + TypeScript, Tailwind CSS 4 (`@tailwindcss/vite`), Framer Motion, React Router 7, lucide-react. Deployed on Vercel as a SPA (`vercel.json` rewrites everything to `index.html`). Analytics: Umami (script in `index.html`). Contact form: FormSubmit AJAX endpoint in `src/pages/Contact.tsx`.

## Commands

- `npm run dev` — dev server
- `npm run lint` · `npm run typecheck` · `npm test` (Playwright, builds and serves on port 4317)
- `npm run check` — all three; CI runs the same in `.github/workflows/ci.yml`

## Architecture

- **Content is typed TypeScript, not JSON.** `src/content/types.ts` defines `Content`; `en.ts` and `es.ts` implement it, so a missing translation is a type error. Language-independent data (projects, jobs, case-study metadata, CV file paths, profile links) lives in `src/content/data.ts`.
- **Language comes from the URL.** English at `/`, Spanish at `/es/...`. `src/App.tsx` mounts the same route tree twice inside `LangProvider`. Use `useLang()` for `t`, `to(path)` (localizes a path) and `alternatePath`. Path helpers live in `src/lib/paths.ts`.
- **Per-page SEO** via `useDocumentMeta(title, description)`: title, description, OG, canonical and hreflang. Static fallbacks, JSON-LD and the OG image (`public/og.png`) are in `index.html`. Keep `public/sitemap.xml` in sync when adding routes.
- **Theme**: CSS variables on `html[data-theme]` (`src/index.css`), mapped to Tailwind colors through `@theme inline` (`bg`, `surface`, `fg`, `muted`, `subtle`, `accent`, …). An inline script in `index.html` prevents a flash; `useTheme()` toggles and persists it. Use the tokens, not raw colors.
- **Components**: `src/components/ui.tsx` (Reveal, SectionHeading, PageHeader, Chips, brand icons), `Layout`, `CommandPalette` (⌘K), `CvMenu`, `ProjectCard`. Pages in `src/pages/`.
- **CVs**: `public/cv/Ramiro_Toulemonde_CV-{1-general|2-frontend-mobile|3-fullstack|4-ai-powered}_{EN|ES}.pdf`, wired through `CV_FILES` in `data.ts`.

## Content rules (non-negotiable)

- Do not invent experience, metrics, employers, users, clients, testimonials or finished projects. Every claim must be backed by the CV, the repos or the owner.
- Keep professional work and personal products clearly labeled. Employer and client work stays anonymized; no confidential code, data or names.
- English level is B2 · Upper Intermediate. Do not claim RAG, GraphQL or evals unless they exist in a real project.
- Do not publish or deploy to production without the owner's approval.

## Quality bar

- Accessibility: Playwright runs axe (WCAG 2.1 AA) on key pages in light and dark; keep it at zero serious violations. Text must hold 4.5:1 contrast — `subtle` is the lightest allowed text color.
- No horizontal overflow at 375 px; tests check every page.
- Respect `prefers-reduced-motion` (Reveal and global CSS already do).
