import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import type { ProjectMeta } from "../content/types";
import { useLang } from "../lib/i18n";
import { Chips, GithubIcon } from "./ui";

const STATUS_STYLE: Record<ProjectMeta["status"], string> = {
  live: "text-accent border-accent/40",
  beta: "text-fg border-line",
  development: "text-muted border-line",
  caseStudy: "text-fg border-line",
  private: "text-muted border-line",
};

export default function ProjectCard({ project, headingLevel = "h3" }: { project: ProjectMeta; headingLevel?: "h2" | "h3" }) {
  const { t, to } = useLang();
  const text = t.projects.items[project.id];
  const Heading = headingLevel;

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-accent/50">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface-2">
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        ) : (
          <div
            className="flex h-full w-full items-end p-5"
            style={{ backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
            aria-hidden="true"
          >
            <ul className="flex flex-col gap-1.5">
              {project.stack.slice(0, 4).map((s, i) => (
                <li key={s} className="font-mono text-xs text-subtle" style={{ paddingLeft: `${i * 14}px` }}>
                  <span className="text-accent">→</span> {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLE[project.status]}`}>
            {t.projects.status[project.status]}
          </span>
        </div>
        <Heading className="text-lg font-semibold tracking-tight">{text.title}</Heading>
        <p className="mt-2 text-sm leading-relaxed text-muted">{text.summary}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-muted">
          {text.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-subtle">
          <span className="font-medium text-muted">{t.projects.labels.role}:</span> {text.role}
        </p>
        <div className="mt-4">
          <Chips items={project.stack} />
        </div>
        {(project.demo || project.repo || project.caseStudy) && (
          <div className="mt-auto flex flex-wrap gap-4 pt-5 text-sm">
            {project.caseStudy && (
              <Link to={to(`/case-studies/${project.caseStudy}`)} className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                <FileText size={14} aria-hidden="true" /> {t.projects.labels.caseStudy}
              </Link>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
                <ArrowUpRight size={14} aria-hidden="true" /> {project.demoAccount ? t.projects.labels.tryDemo : t.projects.labels.demo}
                <span className="sr-only">: {text.title}</span>
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
                <GithubIcon width={14} height={14} /> {t.projects.labels.repo}
                <span className="sr-only">: {text.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
