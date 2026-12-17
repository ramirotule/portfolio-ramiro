import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import CvMenu from "../components/CvMenu";
import ProjectCard from "../components/ProjectCard";
import { GithubIcon, LinkedinIcon, Reveal, SectionHeading } from "../components/ui";
import { CASE_STUDIES, JOBS, PROFILE, PROJECTS } from "../content/data";
import { useLang } from "../lib/i18n";
import { formatRange } from "../lib/format";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function Home() {
  const { t, to, lang } = useLang();
  useDocumentMeta();
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-16 pb-20 sm:pt-28 sm:pb-24" aria-labelledby="hero-title">
        <p className="eyebrow mb-6">{t.hero.eyebrow}</p>
        <h1 id="hero-title" className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t.hero.subtitle}</p>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {t.hero.availability}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to={to("/projects")} className="btn-primary">
            {t.hero.ctaProjects} <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <CvMenu />
          <div className="ml-1 flex items-center gap-1">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg" aria-label="LinkedIn">
              <LinkedinIcon width={18} height={18} />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg" aria-label="GitHub">
              <GithubIcon width={18} height={18} />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg" aria-label="Email">
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Proof strip */}
        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
          {t.proof.map((p) => (
            <div key={p.value} className="flex flex-col-reverse bg-surface p-5">
              <dt className="mt-1 text-sm leading-snug text-muted">{p.label}</dt>
              <dd className="font-mono text-2xl font-medium text-fg">{p.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Selected work */}
      <section className="container-page py-16" aria-labelledby="work-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="work-title" title={t.home.selectedWork} intro={t.home.selectedWorkIntro} />
          <Link to={to("/projects")} className="mb-10 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
            {t.home.allProjects} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience summary */}
      <section className="container-page py-16" aria-labelledby="exp-title">
        <SectionHeading id="exp-title" title={t.home.experienceTitle} intro={t.home.experienceIntro} />
        <ol className="divide-y divide-line rounded-xl border border-line bg-surface">
          {JOBS.map((job) => (
            <li key={job.id} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p className="font-medium">{t.experience.jobs[job.id].role}</p>
                <p className="text-sm text-muted">{job.company}</p>
              </div>
              <p className="font-mono text-xs text-subtle">{formatRange(job.start, job.end, lang, t.experience.present)}</p>
            </li>
          ))}
        </ol>
        <Link to={to("/experience")} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
          {t.home.fullExperience} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </section>

      {/* Case studies */}
      <section className="container-page py-16" aria-labelledby="cs-title">
        <SectionHeading id="cs-title" title={t.home.caseStudiesTitle} intro={t.home.caseStudiesIntro} />
        <div className="grid gap-6 md:grid-cols-3">
          {CASE_STUDIES.map((cs, i) => {
            const text = t.caseStudies.items[cs.slug];
            return (
              <Reveal key={cs.slug} delay={i * 0.05}>
                <Link to={to(`/case-studies/${cs.slug}`)} className="card group flex h-full flex-col p-6 transition-colors hover:border-accent/50">
                  <p className="eyebrow">{text.kind}</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{text.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text.subtitle}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-accent">
                    {t.home.read} <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container-page py-16" aria-labelledby="cta-title">
        <div className="card flex flex-col items-start gap-6 p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 id="cta-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.home.contactTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{t.home.contactText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={to("/contact")} className="btn-primary">
              {t.home.contactCta} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <CvMenu align="right" />
          </div>
        </div>
      </section>
    </>
  );
}
