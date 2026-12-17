import { Link } from "react-router-dom";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";

export default function NotFound() {
  const { t, to } = useLang();
  useDocumentMeta(t.notFound.title);
  return (
    <section className="container-page py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{t.notFound.title}</h1>
      <p className="mt-3 text-muted">{t.notFound.text}</p>
      <Link to={to("/")} className="btn-primary mt-8">
        {t.notFound.back}
      </Link>
    </section>
  );
}
