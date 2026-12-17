import { Check, Copy, Mail, Send } from "lucide-react";
import { useState } from "react";
import CvMenu from "../components/CvMenu";
import { GithubIcon, LinkedinIcon, PageHeader } from "../components/ui";
import { PROFILE } from "../content/data";
import { useLang } from "../lib/i18n";
import { useDocumentMeta } from "../lib/useDocumentMeta";

const ENDPOINT = "https://formsubmit.co/ajax/6d5db49cc754fac8dc7378e2478d6c69";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "name" | "email" | "message";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  useDocumentMeta(c.title, c.intro);
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Partial<Record<Field, string>> = {};
    if (!values.name.trim()) next.name = c.required;
    if (!EMAIL_RE.test(values.email)) next.email = c.invalidEmail;
    if (!values.message.trim()) next.message = c.required;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, _subject: "Portfolio contact", _template: "table" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const input =
    "mt-1.5 w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-fg placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

  const field = (name: Field, label: string, type = "text") => (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      {name === "message" ? (
        <textarea
          id={name}
          name={name}
          rows={6}
          value={values[name]}
          onChange={(e) => setValues({ ...values, [name]: e.target.value })}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          className={input}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          autoComplete={name === "email" ? "email" : "name"}
          value={values[name]}
          onChange={(e) => setValues({ ...values, [name]: e.target.value })}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          className={input}
        />
      )}
      {errors[name] && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-500">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <>
      <PageHeader title={c.title} intro={c.intro} />
      <section className="container-page grid gap-12 lg:grid-cols-[1fr_320px]">
        <form onSubmit={onSubmit} noValidate className="card max-w-2xl space-y-5 p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("name", c.name)}
            {field("email", c.email, "email")}
          </div>
          {field("message", c.message)}
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" className="btn-primary" disabled={status === "submitting"}>
              <Send size={16} aria-hidden="true" />
              {status === "submitting" ? c.submitting : c.submit}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "success" && <span className="text-accent">{c.success}</span>}
              {status === "error" && <span className="text-red-500">{c.error}</span>}
            </p>
          </div>
        </form>

        <aside>
          <h2 className="text-sm font-semibold">{c.direct}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <Mail size={16} aria-hidden="true" /> {PROFILE.email}
              </a>
              <button type="button" onClick={copyEmail} className="inline-flex h-7 w-7 items-center justify-center rounded-md text-subtle hover:bg-surface-2 hover:text-fg" aria-label={copied ? c.copied : c.copyEmail}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              </button>
            </li>
            <li>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <LinkedinIcon width={16} height={16} /> linkedin.com/in/ramirotoulemonde
              </a>
            </li>
            <li>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                <GithubIcon width={16} height={16} /> github.com/ramirotule
              </a>
            </li>
          </ul>
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-semibold">{t.cv.title}</h2>
            <CvMenu />
          </div>
        </aside>
      </section>
    </>
  );
}
