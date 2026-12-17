import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { PageHeader, Reveal } from "../components/ui";
import { PROJECTS } from "../content/data";
import type { ProjectCategory } from "../content/types";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";

type Filter = "all" | ProjectCategory;
const FILTERS: Filter[] = ["all", "fullstack", "ai", "mobile"];

export default function Projects() {
  const { t } = useLang();
  useDocumentMeta(t.projects.title, t.projects.intro);
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <>
      <PageHeader title={t.projects.title} intro={t.projects.intro}>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t.projects.title}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${filter === f ? "border-accent bg-accent-soft text-fg" : "border-line text-muted hover:text-fg"}`}
            >
              {t.projects.filters[f]}
            </button>
          ))}
        </div>
      </PageHeader>
      <section className="container-page" aria-live="polite">
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i, 4) * 0.04}>
              <ProjectCard project={p} headingLevel="h2" />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-sm text-subtle">{t.projects.disclaimer}</p>
      </section>
    </>
  );
}
