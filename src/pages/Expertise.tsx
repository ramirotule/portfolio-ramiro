import { PageHeader, Reveal, SectionHeading } from "../components/ui";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function Expertise() {
  const { t } = useLang();
  useDocumentMeta(t.expertise.title, t.expertise.intro);
  const e = t.expertise;

  return (
    <>
      <PageHeader title={e.title} intro={e.intro} />

      <section className="container-page" aria-label={e.title}>
        <div className="grid gap-6 lg:grid-cols-3">
          {e.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.05}>
              <div className="card h-full p-6">
                <h2 className="text-lg font-semibold tracking-tight">{col.title}</h2>
                <p className="mt-1 text-sm text-subtle">{col.description}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {col.items.map((item) => (
                    <li key={item} className={`rounded-md border px-2.5 py-1 text-sm ${i === 0 ? "border-accent/40 text-fg" : i === 1 ? "border-line text-fg" : "border-dashed border-line text-muted"}`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="architecture" className="container-page mt-24" aria-labelledby="arch-title">
        <SectionHeading id="arch-title" title={e.architectureTitle} intro={e.architectureIntro} />
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
          {e.architecture.map((a) => (
            <div key={a.title} className="bg-surface p-6">
              <h3 className="font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="ai" className="container-page mt-24" aria-labelledby="ai-title">
        <SectionHeading id="ai-title" title={e.aiTitle} intro={e.aiIntro} />
        <ol className="grid gap-6 md:grid-cols-3">
          {e.ai.map((a, i) => (
            <li key={a.title} className="card p-6">
              <p className="font-mono text-xs text-subtle">0{i + 1}</p>
              <h3 className="mt-2 font-semibold">{a.title}</h3>
              <p className={`mt-1 text-xs font-medium ${i < 2 ? "text-accent" : "text-muted"}`}>{a.status}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
