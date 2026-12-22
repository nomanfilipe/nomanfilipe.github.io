import type { Lang } from './shared';

export type ExperienceGroup = { title: string; items: string[] };

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  /** Parágrafos de resumo (usado na Octadesk). */
  paragraphs?: string[];
  /** Primeiro grupo aparece aberto; os demais ficam em "ver mais". */
  groups?: ExperienceGroup[];
  tags: string[];
};

export type Case = {
  key: 'cotacao' | 'voos' | 'danfe' | 'retiro';
  title: string;
  alt: string;
  summary: string;
  link?: string;
  challenge: string;
  solution: string;
  solutionItems?: string[];
  results?: string[];
  tags: string[];
};

export type Content = {
  lang: Lang;
  meta: { title: string; description: string };
  nav: {
    experience: string;
    education: string;
    cases: string;
    skills: string;
    testimonials: string;
    blog: string;
    contact: string;
  };
  ui: {
    menu: string;
    close: string;
    theme: string;
    language: string;
    showMore: string;
    showLess: string;
    skip: string;
  };
  hero: {
    role: string;
    headline: string;
    intro: string;
    cv: string;
    cases: string;
    blog: string;
    stats: { value: string; label: string }[];
    ledgerTitle: string;
    ledger: { value: string; label: string; where: string }[];
  };
  experience: { title: string; items: Experience[] };
  education: {
    title: string;
    academicTitle: string;
    academic: { course: string; school: string; period: string; status: string }[];
    certsTitle: string;
    coursesTitle: string;
    courses: string[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  cases: {
    title: string;
    intro: string;
    challenge: string;
    solution: string;
    results: string;
    visit: string;
    items: Case[];
  };
  skills: { title: string; groups: { name: string; items: string[] }[]; toolsTitle: string };
  testimonials: {
    title: string;
    intro: string;
    items: { quote: string; name: string; role: string; key: 'nayara' | 'marilia' | 'vinicius' | 'fernanda' }[];
  };
  blog: { title: string; intro: string; empty: string; all: string; follow: string };
  contact: { title: string; text: string; email: string; whatsapp: string; linkedin: string };
  footer: { rights: string; rss: string };
};
