export type Lang = "en" | "es";

export type ProjectCategory = "fullstack" | "ai" | "mobile";
export type ProjectStatus = "live" | "beta" | "development" | "caseStudy" | "private";

export interface ProjectText {
  title: string;
  summary: string;
  role: string;
  highlights: string[];
}

export interface ProjectMeta {
  id: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  stack: string[];
  image?: string;
  demo?: string;
  /** The demo has a public demo account ("Try the demo" button on its login). */
  demoAccount?: boolean;
  repo?: string;
  caseStudy?: string;
  featured?: boolean;
}

export interface JobText {
  role: string;
  context: string;
  bullets: string[];
}

export interface JobMeta {
  id: string;
  company: string;
  start: string;
  end: string | null;
  location: Record<Lang, string>;
  stack: string[];
}

export interface DiagramNode {
  label: string;
  detail?: string;
}

export interface CaseStudyText {
  title: string;
  subtitle: string;
  kind: string;
  role: string;
  period: string;
  notice?: string;
  problem: string;
  context: string;
  architecture: { diagram: DiagramNode[]; points: string[] };
  challenges: { challenge: string; solution: string }[];
  decisions: { decision: string; alternative: string; why: string }[];
  testing: string[];
  results: string[];
  next: string[];
}

export interface CaseStudyMeta {
  slug: string;
  stack: string[];
  repo?: string;
}

export interface CvVariant {
  id: "general" | "frontend-mobile" | "fullstack" | "ai-powered";
  label: string;
  description: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    home: string;
    about: string;
    experience: string;
    expertise: string;
    projects: string;
    caseStudies: string;
    contact: string;
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    language: string;
    skipToContent: string;
    commandHint: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availability: string;
    ctaProjects: string;
    ctaCv: string;
  };
  proof: { value: string; label: string }[];
  home: {
    selectedWork: string;
    selectedWorkIntro: string;
    allProjects: string;
    experienceTitle: string;
    experienceIntro: string;
    fullExperience: string;
    caseStudiesTitle: string;
    caseStudiesIntro: string;
    read: string;
    contactTitle: string;
    contactText: string;
    contactCta: string;
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    storyTitle: string;
    story: { period: string; title: string; text: string }[];
    howTitle: string;
    how: { title: string; text: string }[];
    referencesTitle: string;
    referencesIntro: string;
    outsideTitle: string;
    outside: string;
    educationTitle: string;
    education: { degree: string; school: string; year: string };
    languagesTitle: string;
    languages: { name: string; level: string }[];
    photoAlt: string;
  };
  experience: {
    title: string;
    intro: string;
    present: string;
    jobs: Record<string, JobText>;
    projectsNote: string;
  };
  expertise: {
    title: string;
    intro: string;
    columns: { title: string; description: string; items: string[] }[];
    architectureTitle: string;
    architectureIntro: string;
    architecture: { title: string; text: string }[];
    aiTitle: string;
    aiIntro: string;
    ai: { title: string; status: string; text: string }[];
  };
  projects: {
    title: string;
    intro: string;
    filters: Record<"all" | ProjectCategory, string>;
    status: Record<ProjectStatus, string>;
    labels: { demo: string; tryDemo: string; repo: string; caseStudy: string; role: string };
    disclaimer: string;
    items: Record<string, ProjectText>;
  };
  caseStudies: {
    title: string;
    intro: string;
    back: string;
    labels: {
      problem: string;
      context: string;
      role: string;
      period: string;
      stack: string;
      architecture: string;
      challenges: string;
      challenge: string;
      solution: string;
      decisions: string;
      decision: string;
      alternative: string;
      why: string;
      testing: string;
      results: string;
      next: string;
      repo: string;
    };
    items: Record<string, CaseStudyText>;
  };
  contact: {
    title: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    invalidEmail: string;
    required: string;
    direct: string;
    copyEmail: string;
    copied: string;
  };
  cv: { title: string; intro: string; variants: CvVariant[]; otherLanguage: string };
  footer: { built: string; rights: string };
  command: { placeholder: string; empty: string; navigation: string; actions: string; switchLanguage: string; theme: string };
  notFound: { title: string; text: string; back: string };
}

export interface Reference {
  name: string;
  linkedin: string;
  role: Record<Lang, string>;
  /** Shown first, as larger highlighted cards. */
  featured?: boolean;
}
