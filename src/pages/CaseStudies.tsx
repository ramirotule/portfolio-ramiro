import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Chips, PageHeader } from "../components/ui";
import { CASE_STUDIES } from "../content/data";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function CaseStudies() {
  const { t, to } = useLang();
  useDocumentMeta(t.caseStudies.title, t.caseStudies.intro);
  return (
    <>
      <PageHeader title={t.caseStudies.title} intro={t.caseStudies.intro} />
      <section className="container-page space-y-6">
        {CASE_STUDIES.map((cs) => {
          const text = t.caseStudies.items[cs.slug];
          return (
            <Link key={cs.slug} to={to(`/case-studies/${cs.slug}`)} className="card group block p-6 transition-colors hover:border-accent/50 sm:p-8">
              <p className="eyebrow">{text.kind}</p>
              <h2 className="mt-3 text-xl font-semibold tracking-tight">{text.title}</h2>
              <p className="mt-1 text-muted">{text.subtitle}</p>
              <div className="mt-5">
                <Chips items={cs.stack.slice(0, 6)} />
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                {t.home.read} <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
