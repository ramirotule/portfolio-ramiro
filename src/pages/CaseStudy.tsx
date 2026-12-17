import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Chips, GithubIcon, PageHeader, Reveal } from "../components/ui";
import { CASE_STUDIES } from "../content/data";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import NotFound from "./NotFound";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="border-t border-line py-10 sm:grid sm:grid-cols-[200px_1fr] sm:gap-10">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-subtle sm:mb-0 sm:pt-1">{title}</h2>
        <div>{children}</div>
      </section>
    </Reveal>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-muted">
          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudy() {
  const { slug = "" } = useParams();
  const { t, to } = useLang();
  const meta = CASE_STUDIES.find((c) => c.slug === slug);
  const cs = t.caseStudies.items[slug];
  useDocumentMeta(cs?.title, cs?.subtitle);
  if (!meta || !cs) return <NotFound />;
  const L = t.caseStudies.labels;

  return (
    <article>
      <PageHeader title={cs.title} intro={cs.subtitle}>
        <p className="eyebrow mt-6">{cs.kind}</p>
      </PageHeader>

      <div className="container-page">
        <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          <div className="bg-surface p-5">
            <dt className="text-xs text-subtle">{L.role}</dt>
            <dd className="mt-1 text-sm font-medium">{cs.role}</dd>
          </div>
          <div className="bg-surface p-5">
            <dt className="text-xs text-subtle">{L.period}</dt>
            <dd className="mt-1 text-sm font-medium">{cs.period}</dd>
          </div>
          <div className="bg-surface p-5">
            <dt className="text-xs text-subtle">{L.stack}</dt>
            <dd className="mt-2">
              <Chips items={meta.stack} />
            </dd>
          </div>
        </dl>

        {cs.notice && (
          <p className="mt-6 flex items-start gap-2 rounded-lg border border-line bg-surface-2 p-4 text-sm text-muted">
            <Info size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            {cs.notice}
          </p>
        )}

        <div className="mt-12">
          <Block title={L.problem}>
            <p className="text-lg leading-relaxed text-fg">{cs.problem}</p>
          </Block>
          <Block title={L.context}>
            <p className="leading-relaxed text-muted">{cs.context}</p>
          </Block>
          <Block title={L.architecture}>
            <ol className="mb-8 flex flex-col gap-2 md:flex-row md:items-stretch" aria-label={L.architecture}>
              {cs.architecture.diagram.map((node, i) => (
                <li key={node.label} className="flex flex-1 flex-col md:flex-row md:items-center">
                  <div className="card flex-1 p-4">
                    <p className="text-sm font-semibold">{node.label}</p>
                    {node.detail && <p className="mt-1 text-xs text-subtle">{node.detail}</p>}
                  </div>
                  {i < cs.architecture.diagram.length - 1 && (
                    <ArrowRight size={16} className="mx-auto my-1 rotate-90 text-accent md:mx-2 md:my-0 md:rotate-0" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
            <Bullets items={cs.architecture.points} />
          </Block>
          <Block title={L.challenges}>
            <dl className="space-y-5">
              {cs.challenges.map((c) => (
                <div key={c.challenge} className="card p-5">
                  <dt className="font-medium">{c.challenge}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">
                    <span className="font-medium text-accent">{L.solution}: </span>
                    {c.solution}
                  </dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title={L.decisions}>
            <div className="overflow-x-auto rounded-md" tabIndex={0} role="region" aria-label={L.decisions}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-subtle">
                    <th scope="col" className="py-2 pr-4 font-medium">{L.decision}</th>
                    <th scope="col" className="py-2 pr-4 font-medium">{L.alternative}</th>
                    <th scope="col" className="py-2 font-medium">{L.why}</th>
                  </tr>
                </thead>
                <tbody>
                  {cs.decisions.map((d) => (
                    <tr key={d.decision} className="border-b border-line align-top">
                      <td className="py-3 pr-4 font-medium text-fg">{d.decision}</td>
                      <td className="py-3 pr-4 text-muted">{d.alternative}</td>
                      <td className="py-3 text-muted">{d.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>
          <Block title={L.testing}>
            <Bullets items={cs.testing} />
          </Block>
          <Block title={L.results}>
            <Bullets items={cs.results} />
          </Block>
          <Block title={L.next}>
            <Bullets items={cs.next} />
          </Block>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Link to={to("/projects")} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
            <ArrowLeft size={14} aria-hidden="true" /> {t.nav.projects}
          </Link>
          {meta.repo && (
            <a href={meta.repo} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <GithubIcon width={16} height={16} /> {L.repo}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
