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
  /** Currículo em PDF, gerado a cada publicação (scripts/cv-pdf.mjs). É a única versão do currículo no site. */
  cv: { pt: '/CV_LuizFilipeNoman.pdf', en: '/CV_LuizFilipeNoman_EN.pdf', es: '/CV_LuizFilipeNoman_ES.pdf' } as Record<Lang, string>,
  github: 'https://github.com/nomanfilipe',
  locality: 'Ribeirão Preto',
  region: 'SP',
  country: 'BR',
  employer: { name: 'Octadesk', url: 'https://www.octadesk.com', parent: 'LWSA' },
  /** Assuntos que o Google e os buscadores de IA associam ao perfil (JSON-LD knowsAbout). */
  knowsAbout: [
    'Product Management',
    'AI Product Management',
    'Product Strategy',
    'Product Discovery',
    'Agentes de IA',
    'AI Agents',
    'Agentic AI',
    'IA generativa',
    'Generative AI',
    'Large Language Models (LLMs)',
    'Retrieval-Augmented Generation (RAG)',
    'Vector Databases',
    'AI Guardrails',
    'LLM Evaluation (Evals)',
    'LLM Fine-tuning',
    'Hybrid Search',
    'Human-in-the-loop',
    'Tool calling',
    'Model Context Protocol (MCP)',
    'AI Agent Orchestration',
    'Agentic Workflows',
    'Workflow Automation',
    'Conversational AI',
    'Conversation Analytics',
    'SaaS B2B',
    'WhatsApp Business Platform',
    'Customer Data Platform (CDP)',
    'Pagamentos',
    'Fintech',
    'E-commerce',
  ],
};

export const certifications = [
  'PMP (PMI) – 09/2023',
  'SAFe 6 Agilist (Scaled Agile) – 10/2024',
  'Flight Levels Systems Architecture (FLSA) – 06/2023',
  'Flight Levels 2 Design (FL2D) – 03/2024',
  'UX-PM Level 1 (UXalliance) – 10/2022',
  'F4P (Kanban University) – 03/2022',
  'CSPO (Scrum Alliance) – 11/2023',
  'PSM I (Scrum.org) – 07/2023',
  'ISO/IEC 27001 ISFS (EXIN) – 07/2020',
  'DevOps Professional (EXIN) – 10/2020',
  'CAPM (PMI) – 2015',
  'IA em Negócios Digitais (Tera) – 11/2025',
  'Product Strategy (Tera) – 10/2025',
  'Liderança e Estratégia de Negócios (Tera) – 10/2025',
  'SQL para Product Managers (Trybe) – 10/2025',
  'JIRA com IA (YesAgile) – 10/2023',
];

export const certGroups: { issuer: string; site: string; logo?: string; h?: number; items: { name: string; year: string }[] }[] = [
  { issuer: 'PMI', site: 'https://www.pmi.org', logo: '/logos/certs/pmi.png', h: 40, items: [{ name: 'PMP', year: '2023' }, { name: 'CAPM', year: '2015' }] },
  { issuer: 'Scaled Agile', site: 'https://scaledagile.com', logo: '/logos/certs/scaled.png', h: 30, items: [{ name: 'SAFe 6 Agilist', year: '2024' }] },
  { issuer: 'Flight Levels Academy', site: 'https://www.flightlevels.io', logo: '/logos/certs/flightlevels.png', h: 36, items: [{ name: 'Flight Levels Systems Architecture (FLSA)', year: '2023' }, { name: 'Flight Levels 2 Design (FL2D)', year: '2024' }] },
  { issuer: 'Tera', site: 'https://somostera.com', logo: '/logos/certs/tera.png', h: 30, items: [{ name: 'IA em Negócios Digitais', year: '2025' }, { name: 'Product Strategy', year: '2025' }, { name: 'Liderança e Estratégia de Negócios', year: '2025' }] },
  { issuer: 'Kanban University', site: 'https://kanban.university', logo: '/logos/certs/kanban.png', h: 38, items: [{ name: 'F4P', year: '2022' }] },
  { issuer: 'Scrum Alliance', site: 'https://www.scrumalliance.org', logo: '/logos/certs/scrumalliance.png', h: 32, items: [{ name: 'CSPO', year: '2023' }] },
  { issuer: 'Scrum.org', site: 'https://www.scrum.org', logo: '/logos/certs/scrumorg.png', h: 44, items: [{ name: 'PSM I', year: '2023' }] },
  { issuer: 'Trybe', site: 'https://betrybe.com', logo: '/logos/certs/trybe.png', h: 28, items: [{ name: 'SQL para Product Managers', year: '2025' }] },
  { issuer: 'EXIN', site: 'https://www.exin.com', logo: '/logos/certs/exin.png', h: 32, items: [{ name: 'ISO/IEC 27001 ISFS', year: '2020' }, { name: 'DevOps Professional', year: '2020' }] },
  { issuer: 'YesAgile', site: 'https://yesagile.com.br', logo: '/logos/certs/yesagile.png', h: 46, items: [{ name: 'JIRA com IA', year: '2023' }] },
  { issuer: 'UXalliance', site: 'https://www.uxalliance.com', logo: '/logos/certs/uxalliance.png', h: 30, items: [{ name: 'UX-PM Level 1', year: '2022' }] },
];

export const tools = [
  'Claude', 'ChatGPT', 'Gemini', 'Grok', 'Perplexity', 'Cursor', 'Lovable', 'OpenClaw', 'Supabase',
  'SQL', 'BigQuery', 'Snowflake', 'Metabase', 'Power BI', 'Mixpanel', 'Google Analytics', 'Hotjar', 'Microsoft Clarity',
  'Smartlook', 'Adjust', 'Firebase Remote Config', 'Google Cloud Platform (GCP)', 'GitHub', 'GitLab', 'Postman',
  'HubSpot', 'VTEX', 'Jira', 'Jira Advanced Roadmaps', 'Confluence', 'Notion', 'Trello', 'MS Project', 'Miro', 'Mural',
  'Figma', 'FigJam', 'Zeplin', 'Maze', 'Typeform', 'SurveyMonkey',
];

export const testimonialLinks = {
  nayara: 'https://www.linkedin.com/in/nayara-ribeiro',
  marilia: 'https://www.linkedin.com/in/marilia-soares',
  vinicius: 'https://www.linkedin.com/in/vinicius-alencar',
  fernanda: 'https://www.linkedin.com/in/fernanda-queiroz',
};

/**
 * Empresas da trajetória: site oficial e logotipo (carregado do próprio site da empresa e mostrado em preto).
 * Sem logotipo, o nome aparece em texto. Para trocar por um arquivo próprio, ponha em public/logos/ e use '/logos/arquivo'.
 */
export const companies = {
  octadesk: { name: 'Octadesk', brand: { b1: '16, 74, 140', b2: '120, 170, 235', tint: '#f3f7fe' }, site: 'https://www.octadesk.com', logo: 'https://cdn.prod.website-files.com/60e35c6041d222f27a068d89/691db469e7d2951439a3561e_logotipo-octadesk-branco.svg' },
  lojadomecanico: { name: 'Loja do Mecânico', brand: { b1: '230, 72, 0', b2: '17, 20, 26', tint: '#fff6f1' }, site: 'https://www.lojadomecanico.com.br', logo: '/logos/lojadomecanico.png' },
  maistodos: { name: 'Mais TODOS', brand: { b1: '113, 0, 212', b2: '111, 188, 22', tint: '#f8f3ff' }, site: 'https://maistodos.com.br', logo: 'https://maistodos.com.br/wp-content/uploads/2024/08/logo-white-and-green.webp' },
  genialsoft: { name: 'Genialsoft', site: 'https://www.genialsoft.com.br', brand: { b1: '2, 132, 199', b2: '56, 189, 248', tint: '#f0f8ff' } },
  usiminas: { name: 'Usiminas', site: 'https://www.usiminas.com', logo: '/logos/usiminas.png' },
  boacha: { name: 'Produtos Boachá', site: 'https://produtosboacha.com.br', logo: '/logos/boacha.png', square: true },
  cenibra: { name: 'Cenibra', site: 'https://www.cenibra.com.br', logo: '/logos/cenibra.png', square: true },
} as const satisfies Record<string, { name: string; site?: string; logo?: string; square?: boolean; brand?: { b1: string; b2: string; tint: string } }>;
export type CompanyKey = keyof typeof companies;

export const caseImages = {
  cotacao: { src: '/cases/cotacao.svg', width: 960, height: 600 },
  boacha: { src: '/cases/boacha.webp', width: 1280, height: 800 },
  voos: { src: '/cases/voos.svg', width: 960, height: 600 },
  danfe: { src: '/cases/danfe.webp', width: 1024, height: 1280 },
};

export const langs = ['pt', 'en', 'es'] as const;
export const langNames = { pt: 'Português', en: 'English', es: 'Español' } as const;
export type Lang = (typeof langs)[number];
export const homePath: Record<Lang, string> = { pt: '/', en: '/en/', es: '/es/' };
export const cvPath: Record<Lang, string> = { pt: '/cv/', en: '/en/cv/', es: '/es/cv/' };
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es' };
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' };
export const ogSite: Record<Lang, string> = { pt: '/og/perfil-pt.png', en: '/og/perfil-en.png', es: '/og/perfil-es.png' };

/** Título e texto que acompanham a imagem quando o link da página inicial é compartilhado (os do Google ficam em meta). */
export const ogTexto: Record<Lang, { title: string; description: string }> = {
  pt: {
    title: 'Luiz Filipe Noman | AI Product Lead | Head de Produto',
    description:
      'Lidero agentes de IA, automações, a parceria com a Meta e os novos canais da Octadesk. Na carreira, levei SuperApp, pagamentos, crédito e e-commerce à escala.',
  },
  en: {
    title: 'Luiz Filipe Noman | AI Product Lead | Head of Product',
    description:
      'I lead AI agents, automation, the Meta partnership and new channels at Octadesk. Over my career, I have taken a SuperApp, payments, credit and e-commerce to scale.',
  },
  es: {
    title: 'Luiz Filipe Noman | AI Product Lead | Head de Producto',
    description:
      'Lidero agentes de IA, automatizaciones, la alianza con Meta y los nuevos canales de Octadesk. En mi carrera, llevé a escala una SuperApp, pagos, crédito y e-commerce.',
  },
};
