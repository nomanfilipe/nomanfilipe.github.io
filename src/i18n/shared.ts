// Dados que não mudam entre idiomas.

export const site = {
  url: 'https://filipenoman.com.br',
  name: 'Luiz Filipe Noman',
  shortName: 'Filipe Noman',
  /** Vem da variável CONTACT_EMAIL do repositório (Settings → Secrets and variables → Actions → Variables). */
  email: (import.meta.env.PUBLIC_CONTACT_EMAIL as string | undefined) ?? '',
  whatsapp: 'https://wa.me/5516992712512',
  whatsappLabel: '+55 16 99271-2512',
  linkedin: 'https://www.linkedin.com/in/filipenoman',
  linkedinLabel: '/filipenoman',
  cv: '/CV_LuizFilipeNoman.pdf',
  github: 'https://github.com/nomanfilipe',
  locality: 'Bebedouro',
  region: 'SP',
  country: 'BR',
  employer: { name: 'Octadesk', url: 'https://www.octadesk.com', parent: 'LWSA' },
  /** Assuntos que o Google e os buscadores de IA associam ao perfil (JSON-LD knowsAbout). */
  knowsAbout: [
    'Product Management',
    'AI Product Management',
    'Agentes de IA',
    'AI agents',
    'IA generativa',
    'Large Language Models',
    'SaaS conversacional',
    'Conversational AI',
    'WhatsApp Business',
    'Customer Data Platform',
    'Pagamentos',
    'Fintech',
    'E-commerce',
    'Product Discovery',
    'OKRs',
    'Product Strategy',
  ],
};

export const certifications = [
  'PMP (PMI) – 09/2023',
  'SAFe 6 Agilist (Scaled Agile) – 10/2024',
  'Flight Levels Systems Architecture (FLSA) – 06/2023',
  'Flight Levels 2 Design (FL2D) – 03/2024',
  'UX-PM Level 1 – 10/2022',
  'F4P (Kanban University) – 03/2022',
  'CSPO (Scrum Alliance) – 11/2023',
  'PSM I (Scrum.org) – 07/2023',
  'ISO/IEC 27001 ISFS (EXIN) – 07/2020',
  'DevOps Professional (EXIN) – 10/2020',
  'CAPM (PMI) – 2015',
];

export const tools = [
  'Mixpanel', 'Metabase', 'PowerBI', 'Snowflake', 'BigQuery', 'Google Cloud Platform',
  'Google Analytics', 'Figma', 'FigJam', 'Miro', 'Jira', 'Jira Advanced Roadmaps', 'Trello',
  'Gitlab/Github', 'Mural', 'MS-Project', 'Confluence', 'Notion', 'Hotjar', 'Adjust', 'Postman',
  'Firebase Remote Config', 'Smartlook', 'Zeplin', 'Maze', 'Typeform', 'Survey Monkey', 'Lovable',
  'Cursor', 'Openclaw', 'Whatsapp', 'Supabase', 'Claude', 'Gemini', 'ChatGPT', 'Perplexity', 'GROK',
  'Clarity',
];

export const testimonialLinks = {
  nayara: 'https://www.linkedin.com/in/nayara-ribeiro',
  marilia: 'https://www.linkedin.com/in/marilia-soares',
  vinicius: 'https://www.linkedin.com/in/vinicius-alencar',
  fernanda: 'https://www.linkedin.com/in/fernanda-queiroz',
};

export const caseImages = {
  compras: { src: '/cases/compras.webp', width: 1280, height: 960 },
  danfe: { src: '/cases/danfe.webp', width: 1024, height: 1280 },
  retiro: { src: '/cases/retiro.webp', width: 1080, height: 1350 },
};

export const langs = ['pt', 'en', 'es'] as const;
export type Lang = (typeof langs)[number];
export const homePath: Record<Lang, string> = { pt: '/', en: '/en/', es: '/es/' };
export const cvPath: Record<Lang, string> = { pt: '/cv/', en: '/en/cv/', es: '/es/cv/' };
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es' };
