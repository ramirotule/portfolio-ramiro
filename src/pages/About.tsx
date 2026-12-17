import CvMenu from "../components/CvMenu";
import { LinkedinIcon, PageHeader, Reveal, SectionHeading } from "../components/ui";
import { REFERENCES } from "../content/data";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function About() {
  const { t, lang } = useLang();
  const a = t.about;
  useDocumentMeta(a.title, a.lead);

  return (
    <>
      <PageHeader title={a.title} />
      <section className="container-page grid gap-12 lg:grid-cols-[1fr_320px]">
        <div className="max-w-2xl">
          <p className="text-xl leading-relaxed text-fg sm:text-2xl">{a.lead}</p>
          <div className="prose-body mt-8 space-y-5">
            {a.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8">
            <CvMenu variant="primary" />
          </div>
        </div>
        <aside className="space-y-6">
          <img
            src="/assets/profile.webp"
            alt={a.photoAlt}
            width={320}
            height={320}
            className="aspect-square w-full max-w-xs rounded-xl border border-line object-cover"
            loading="lazy"
          />
          <div className="card p-5">
            <h2 className="text-sm font-semibold">{a.educationTitle}</h2>
            <p className="mt-2 text-sm text-fg">{a.education.degree}</p>
            <p className="text-sm text-muted">
              {a.education.school} · {a.education.year}
            </p>
            <h2 className="mt-5 text-sm font-semibold">{a.languagesTitle}</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {a.languages.map((l) => (
                <li key={l.name}>
                  <span className="text-fg">{l.name}:</span> <span className="text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="container-page mt-24" aria-labelledby="story-title">
        <SectionHeading id="story-title" title={a.storyTitle} />
        <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5">
          {a.story.map((s) => (
            <li key={s.period} className="bg-surface p-5">
              <p className="font-mono text-xs text-accent">{s.period}</p>
              <h3 className="mt-2 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-24" aria-labelledby="how-title">
        <SectionHeading id="how-title" title={a.howTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {a.how.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.04}>
              <div className="card h-full p-6">
                <h3 className="font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page mt-24" aria-labelledby="references-title">
        <SectionHeading id="references-title" title={a.referencesTitle} intro={a.referencesIntro} />
        <ul className="grid gap-4 md:grid-cols-3">
          {REFERENCES.filter((r) => r.featured).map((r) => (
            <li key={r.linkedin}>
              <a
                href={r.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent-soft p-6 transition-colors hover:border-accent"
              >
                <span>
                  <span className="block text-lg font-semibold">{r.name}</span>
                  <span className="mt-1 block text-sm text-muted">{r.role[lang]}</span>
                </span>
                <LinkedinIcon width={22} height={22} className="shrink-0 text-accent" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {REFERENCES.filter((r) => !r.featured).map((r) => (
            <li key={r.linkedin}>
              <a
                href={r.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex h-full items-center justify-between gap-3 px-4 py-3 transition-colors hover:border-accent/50"
              >
                <span>
                  <span className="block text-sm font-medium">{r.name}</span>
                  <span className="block text-xs text-muted">{r.role[lang]}</span>
                </span>
                <LinkedinIcon width={16} height={16} className="shrink-0 text-subtle transition-colors group-hover:text-accent" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-24 max-w-3xl" aria-labelledby="outside-title">
        <h2 id="outside-title" className="text-xl font-semibold tracking-tight">
          {a.outsideTitle}
        </h2>
        <p className="mt-3 leading-relaxed text-muted">{a.outside}</p>
      </section>
    </>
  );
}
