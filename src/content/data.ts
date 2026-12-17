import type { CaseStudyMeta, JobMeta, Lang, ProjectMeta, Reference } from "./types";

export const PROFILE = {
  name: "Ramiro Toulemonde",
  email: "ramiro.toulemonde@gmail.com",
  linkedin: "https://www.linkedin.com/in/ramirotoulemonde",
  github: "https://github.com/ramirotule",
  site: "https://www.ramirotoulemonde.com.ar",
};

export const JOBS: JobMeta[] = [
  {
    id: "wes",
    company: "WES IT",
    start: "2026-09",
    end: "2026-12",
    location: { en: "Remote · Argentina", es: "Remoto · Argentina" },
    stack: ["React Native", "TypeScript", "Zustand", "TanStack Query", "React Navigation", "Jest", "RNTL", "Maestro", "Firebase"],
  },
  {
    id: "temperies",
    company: "Temperies",
    start: "2022-03",
    end: "2026-09",
    location: { en: "Remote · U.S. and LATAM clients", es: "Remoto · clientes de EE. UU. y LATAM" },
    stack: ["React", "React Native", "TypeScript", "MobX-State-Tree", "Redux Toolkit", "Material UI", "Storybook", "Jest", "i18next"],
  },
  {
    id: "apa",
    company: "A.P.A.",
    start: "2019-03",
    end: "2022-01",
    location: { en: "Santa Rosa, Argentina", es: "Santa Rosa, Argentina" },
    stack: ["React", "JavaScript", "Firebase", "MySQL", "Bootstrap"],
  },
  {
    id: "ram",
    company: "RAM Informática",
    start: "2008",
    end: "2021",
    location: { en: "Santa Rosa, Argentina", es: "Santa Rosa, Argentina" },
    stack: ["Custom software", "IT services"],
  },
];

export const PROJECTS: ProjectMeta[] = [
  {
    id: "flowinmo",
    categories: ["fullstack"],
    status: "development",
    stack: ["React", "Vite", "TypeScript", "Supabase", "PostgreSQL", "Turborepo"],
    image: "/assets/nodoinmo.webp",
    repo: "https://github.com/nodocoreIT/nodo-core",
    caseStudy: "multi-tenant-saas",
    featured: true,
  },
  {
    id: "flowclinica",
    categories: ["fullstack", "ai"],
    status: "development",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Gemini", "Jitsi (JaaS)", "Mercado Pago"],
    image: "/assets/flowclinica.webp",
    repo: "https://github.com/nodocoreIT/nodo-core",
    caseStudy: "multi-tenant-saas",
  },
  {
    id: "flowrepara",
    categories: ["fullstack"],
    status: "development",
    stack: ["Next.js", "PostgreSQL", "Supabase", "Playwright", "PWA"],
    caseStudy: "multi-tenant-saas",
    featured: true,
  },
  {
    id: "english-coach",
    categories: ["ai", "fullstack"],
    status: "beta",
    stack: ["Next.js", "OpenAI Responses API", "Realtime API", "Zod", "Supabase"],
    featured: true,
  },
  {
    id: "job-finder",
    categories: ["ai", "fullstack"],
    status: "live",
    stack: ["Next.js", "FastAPI", "Supabase", "OpenAI · Gemini · Anthropic", "n8n"],
    image: "/assets/jobhunter.webp",
    demo: "https://buscatrabajo.vercel.app/login",
    demoAccount: true,
    repo: "https://github.com/ramirotule/jobsAutomation",
  },
  {
    id: "white-label-wallet",
    categories: ["mobile"],
    status: "caseStudy",
    stack: ["React Native", "TypeScript", "TanStack Query", "Zustand", "Maestro"],
    caseStudy: "white-label-wallet",
    featured: true,
  },
  {
    id: "punto-automotor",
    categories: ["fullstack"],
    status: "live",
    stack: ["Next.js", "Admin dashboard", "Social media automation", "WhatsApp chatbot"],
    image: "/assets/puntoautomotor.webp",
    demo: "https://puntoautomotor.vercel.app",
    featured: true,
  },
  {
    id: "parfumerie",
    categories: ["fullstack"],
    status: "live",
    stack: ["Next.js", "E-commerce", "Tailwind CSS"],
    image: "/assets/parfumerie.webp",
    demo: "https://www.laparfumeriedesolange.com.ar",
  },
  {
    id: "cantina",
    categories: ["mobile"],
    status: "live",
    stack: ["React Native", "Expo", "TypeScript", "AsyncStorage", "expo-print"],
    image: "/assets/cantina.webp",
    featured: true,
  },
  {
    id: "miralatv",
    categories: ["mobile"],
    status: "beta",
    stack: ["Kotlin", "Jetpack Media3", "HLS", "Android TV", "FFmpeg", "nginx"],
    image: "/assets/miralatv.webp",
  },
  {
    id: "ram-ecommerce",
    categories: ["fullstack"],
    status: "live",
    stack: ["Next.js", "Supabase", "Zustand", "Tailwind CSS"],
    image: "/assets/raminformatica.webp",
    demo: "https://www.raminformatica.com.ar",
    repo: "https://github.com/ramirotule/raminformatica-ecommerce",
  },
  {
    id: "detaquito",
    categories: ["mobile"],
    status: "development",
    stack: ["React Native", "TypeScript", "Reanimated"],
    image: "/assets/detaquito.webp",
    demo: "https://detakito-landing.vercel.app",
  },
  {
    id: "controlgastos",
    categories: ["mobile", "fullstack"],
    status: "live",
    stack: ["React", "React Native", "Supabase", "Recharts"],
    image: "/assets/controlgastos.webp",
    demo: "https://control-finanzas-tules.vercel.app/login",
  },
];

/** People who agreed to be contacted about my work. Shown on the About page. */
export const REFERENCES: Reference[] = [
  { name: "Eduardo Rodriguez", linkedin: "https://www.linkedin.com/in/eduardo-rodriguez-a83b347/", role: { en: "Project Manager · Temperies", es: "Project Manager · Temperies" }, featured: true },
  { name: "Vanesa Dellacqua", linkedin: "https://www.linkedin.com/in/vanesadellacqua/", role: { en: "Founder · Temperies", es: "Founder · Temperies" }, featured: true },
  { name: "Franco Villan", linkedin: "https://www.linkedin.com/in/villanf/", role: { en: "Co-founder · WES IT", es: "Co-founder · WES IT" }, featured: true },
  { name: "Matias Mercado", linkedin: "https://www.linkedin.com/in/matias-mercado-a6739228/", role: { en: "Colleague", es: "Colega" } },
  { name: "Milagros Aranzabe", linkedin: "https://www.linkedin.com/in/milagrosaranzabe/", role: { en: "Colleague", es: "Colega" } },
  { name: "Carlos Gabriel Vergara", linkedin: "https://www.linkedin.com/in/carlos-gabriel-vergara/", role: { en: "Colleague", es: "Colega" } },
  { name: "Lucas Germán Andrada", linkedin: "https://www.linkedin.com/in/lucas-german-andrada/", role: { en: "Colleague", es: "Colega" } },
  { name: "Claudio Mazzoli", linkedin: "https://www.linkedin.com/in/claudio-mazzoli/", role: { en: "Colleague", es: "Colega" } },
];

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "white-label-wallet",
    stack: ["React Native CLI", "TypeScript", "TanStack Query", "Zustand", "React Navigation", "Jest", "RNTL", "Maestro", "Firebase"],
  },
  {
    slug: "multi-tenant-saas",
    stack: ["Next.js", "React", "Supabase", "PostgreSQL", "RLS", "Deno Edge Functions", "Turborepo", "Vitest", "Playwright", "Gemini"],
    repo: "https://github.com/nodocoreIT/nodo-core",
  },
  {
    slug: "performance-and-migrations",
    stack: ["React", "Material UI", "Blueprint JS", "Storybook", "React Native", "Jest", "RTL", "Lighthouse"],
  },
];

export const CV_FILES: Record<Lang, Record<string, string>> = {
  en: {
    general: "/cv/Ramiro_Toulemonde_CV-1-general_EN.pdf",
    "frontend-mobile": "/cv/Ramiro_Toulemonde_CV-2-frontend-mobile_EN.pdf",
    fullstack: "/cv/Ramiro_Toulemonde_CV-3-fullstack_EN.pdf",
    "ai-powered": "/cv/Ramiro_Toulemonde_CV-4-ai-powered_EN.pdf",
  },
  es: {
    general: "/cv/Ramiro_Toulemonde_CV-1-general_ES.pdf",
    "frontend-mobile": "/cv/Ramiro_Toulemonde_CV-2-frontend-mobile_ES.pdf",
    fullstack: "/cv/Ramiro_Toulemonde_CV-3-fullstack_ES.pdf",
    "ai-powered": "/cv/Ramiro_Toulemonde_CV-4-ai-powered_ES.pdf",
  },
};
