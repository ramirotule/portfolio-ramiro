import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Chips, PageHeader, Reveal } from "../components/ui";
import { JOBS } from "../content/data";
import { formatRange } from "../lib/format";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function Experience() {
  const { t, lang, to } = useLang();
  useDocumentMeta(t.experience.title, t.experience.intro);

  return (
    <>
      <PageHeader title={t.experience.title} intro={t.experience.intro} />
      <section className="container-page">
        <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
          {JOBS.map((job) => {
            const text = t.experience.jobs[job.id];
            return (
              <li key={job.id} className="relative">
                <span className="absolute top-2 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent sm:-left-[37px]" aria-hidden="true" />
                <Reveal>
                  <article className="card p-6 sm:p-8">
                    <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h2 className="text-xl font-semibold tracking-tight">{text.role}</h2>
                        <p className="text-muted">
                          {job.company} · <span className="text-subtle">{job.location[lang]}</span>
                        </p>
                      </div>
                      <p className="font-mono text-xs text-subtle">{formatRange(job.start, job.end, lang, t.experience.present)}</p>
                    </header>
                    <p className="mt-4 text-sm italic text-muted">{text.context}</p>
                    <ul className="mt-4 space-y-2.5">
                      {text.bullets.map((b) => (
                        <li key={b} className="flex gap-3 leading-relaxed text-muted">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Chips items={job.stack} />
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <Link to={to("/projects")} className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
          {t.experience.projectsNote} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
