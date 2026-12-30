// Conteúdo das partes novas do site (pipeline, resumo, FAQ, currículo em texto e busca), por idioma.
import type { Lang } from './shared';

export type Extra = {
  pipeline: { label: string; stages: { title: string; text: string }[]; results: string };
  summary: { title: string; text: string; facts: { label: string; value: string }[] };
  faq: { title: string; intro: string; items: { q: string; a: string }[] };
  cv: {
    nav: string;
    title: string;
    description: string;
    summaryTitle: string;
    summary: string;
    experienceTitle: string;
    educationTitle: string;
    certsTitle: string;
    coursesTitle: string;
    skillsTitle: string;
    toolsTitle: string;
    languagesTitle: string;
    location: string;
  };
};

const pt: Extra = {
  pipeline: {
    label: 'Como eu trabalho',
    stages: [
      { title: 'Visão', text: 'Estratégia, OKRs e portfólio de produto' },
      { title: 'Cliente', text: 'Discovery, dados e jornada de ponta a ponta' },
      { title: 'Execução', text: 'Agentes de IA, automação e delivery em escala' },
    ],
    results: 'Resultados',
  },
  summary: {
    title: 'Em resumo',
    text: 'Luiz Filipe Noman é AI Product Lead e Head de Produto, com mais de 10 anos liderando produtos digitais de alta complexidade em SaaS conversacional, fintech, saúde e e-commerce. Hoje lidera o domínio Cross da Octadesk (LWSA): o WOZ, motor de agentes de IA generativa (LLMs, RAG, tool calling e MCP), as integrações e automações, a parceria com a Meta e os novos canais. Já estruturou operações de produto do zero e liderou times de até 25 pessoas.',
    facts: [
      { label: 'Função atual', value: 'AI Domain Product Lead na Octadesk (LWSA), à frente do domínio Cross desde set/2026' },
      { label: 'Especialidades', value: 'Agentes de IA e IA generativa, SaaS conversacional, pagamentos e crédito, dados e CDP, e-commerce' },
      { label: 'Trajetória', value: '10+ anos, 40+ projetos liderados, 5M+ usuários impactados' },
      { label: 'Formação', value: 'Pós em IA (UFV), MBA em IA e Data Science (PUC-RS), Sistemas de Informação (UFVJM)' },
      { label: 'Localização', value: 'Ribeirão Preto – SP, Brasil' },
      { label: 'Idiomas', value: 'Português (nativo), inglês (intermediário avançado) e espanhol (intermediário)' },
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    intro: 'Respostas diretas sobre a minha trajetória.',
    items: [
      {
        q: 'Qual é a sua experiência com agentes de IA e LLMs?',
        a: 'Lidero o WOZ, motor de agentes de IA generativa da Octadesk, e concebi o WOZ 4: prompt único com tool calling nativo (function calling), RAG com embeddings e banco vetorial, guardrails e memória de sessão. Também trabalho com reranking, busca híbrida, fine-tuning, multiagentes, MCP, multi-LLM, engenharia de prompt e de contexto, observabilidade e governança de IA com LGPD.',
      },
      {
        q: 'Como você mede a qualidade de um produto de IA?',
        a: 'Com métricas de qualidade de resposta, taxa de resolução e custo mensal, apoiadas em testes dos agentes (evals), testes A/B de prompts e modelos, revisão humana (human-in-the-loop) e observabilidade do pipeline. O roteamento de modelos por complexidade equilibra qualidade e custo de inferência.',
      },
      {
        q: 'Que times você já liderou?',
        a: 'Uma área de produto de 25 pessoas na Mais TODOS, com PMs, POs, QA, UX, UI, UX Writing e UX Research, e um time de 14 pessoas na Loja do Mecânico. Hoje lidero os quatro pods do domínio Cross na Octadesk: IA, integrações e automações, Meta e canais.',
      },
    ],
  },
  cv: {
    nav: 'Currículo',
    title: 'Currículo de Luiz Filipe Noman | AI Product Lead',
    description: 'Currículo completo: AI Product Lead e Head de Produto com experiência em IA generativa, agentes de IA, LLMs, pagamentos e liderança de produto.',
    summaryTitle: 'Resumo profissional',
    summary:
      'AI Product Lead e Head de Produto com mais de 10 anos de experiência em gestão de produtos: SaaS conversacional, fintech, saúde, e-commerce e marketplace de alto volume. Atualmente lidero o domínio Cross da Octadesk (LWSA): agentes de IA, integrações e automações, a parceria com a Meta e os novos canais. Levo IA generativa da estratégia à operação, com agentes em produção baseados em LLMs, RAG, tool calling e MCP, com guardrails, evals, observabilidade e governança. Montei times do zero, liderei até 25 pessoas e entrego produto com resultado medido em conversão, receita e custo.',
    experienceTitle: 'Experiência profissional',
    educationTitle: 'Formação acadêmica',
    certsTitle: 'Certificações',
    coursesTitle: 'Cursos',
    skillsTitle: 'Competências',
    toolsTitle: 'Ferramentas',
    languagesTitle: 'Idiomas',
    location: 'Ribeirão Preto – SP, Brasil',
  },
};

const en: Extra = {
  pipeline: {
    label: 'How I work',
    stages: [
      { title: 'Vision', text: 'Strategy, OKRs and product portfolio' },
      { title: 'Customer', text: 'Discovery, data and the end-to-end journey' },
      { title: 'Execution', text: 'AI agents, automation and delivery at scale' },
    ],
    results: 'Results',
  },
  summary: {
    title: 'In short',
    text: 'Luiz Filipe Noman is an AI Product Lead and Head of Product with more than 10 years leading complex digital products in conversational SaaS, fintech, healthcare and e-commerce. He currently leads the Cross domain at Octadesk (LWSA): WOZ, the generative AI agent engine (LLMs, RAG, tool calling and MCP), integrations and automation, the Meta partnership and new channels. He has built product operations from scratch and led teams of up to 25 people.',
    facts: [
      { label: 'Current role', value: 'AI Domain Product Lead at Octadesk (LWSA), leading the Cross domain since Sep/2026' },
      { label: 'Expertise', value: 'AI agents and generative AI, conversational SaaS, payments and credit, data and CDP, e-commerce' },
      { label: 'Track record', value: '10+ years, 40+ led projects, 5M+ impacted users' },
      { label: 'Education', value: 'Postgraduate in AI (UFV), MBA in AI and Data Science (PUC-RS), Information Systems (UFVJM)' },
      { label: 'Location', value: 'Ribeirão Preto – SP, Brazil' },
      { label: 'Languages', value: 'Portuguese (native), English (upper intermediate) and Spanish (intermediate)' },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    intro: 'Straight answers about my career.',
    items: [
      {
        q: 'What is your experience with AI agents and LLMs?',
        a: 'I lead WOZ, Octadesk’s generative AI agent engine, and designed WOZ 4: a single prompt with native tool calling (function calling), RAG with embeddings and a vector database, guardrails and session memory. I also work with reranking, hybrid search, fine-tuning, multi-agent systems, MCP, multi-LLM, prompt and context engineering, observability and AI governance under LGPD, Brazil’s data protection law.',
      },
      {
        q: 'How do you measure the quality of an AI product?',
        a: 'With answer-quality metrics, resolution rate and monthly cost, supported by agent testing (evals), A/B testing of prompts and models, human-in-the-loop review and pipeline observability. Model routing by complexity balances quality and inference cost.',
      },
      {
        q: 'What teams have you led?',
        a: 'A 25-person product organization at Mais TODOS, with PMs, POs, QA, UX, UI, UX Writing and UX Research, and a 14-person team at Loja do Mecânico. Today I lead the four pods of the Cross domain at Octadesk: AI, integrations and automation, Meta and channels.',
      },
    ],
  },
  cv: {
    nav: 'Resume',
    title: 'Luiz Filipe Noman Resume | AI Product Lead',
    description: 'Full resume: AI Product Lead and Head of Product experienced in generative AI, AI agents, LLMs, payments and product leadership.',
    summaryTitle: 'Professional summary',
    summary:
      'AI Product Lead and Head of Product with more than 10 years of experience in product management: conversational SaaS, fintech, healthcare, and high-volume e-commerce and marketplaces. I currently lead the Cross domain at Octadesk (LWSA): AI agents, integrations and automation, the Meta partnership and new channels. I take generative AI from strategy to operation, with agents in production built on LLMs, RAG, tool calling and MCP, with guardrails, evals, observability and governance. I have built teams from the ground up, led up to 25 people and ship products with results measured in conversion, revenue and cost.',
    experienceTitle: 'Professional experience',
    educationTitle: 'Education',
    certsTitle: 'Certifications',
    coursesTitle: 'Courses',
    skillsTitle: 'Skills',
    toolsTitle: 'Tools',
    languagesTitle: 'Languages',
    location: 'Ribeirão Preto – SP, Brazil',
  },
};

const es: Extra = {
  pipeline: {
    label: 'Cómo trabajo',
    stages: [
      { title: 'Visión', text: 'Estrategia, OKRs y portafolio de producto' },
      { title: 'Cliente', text: 'Discovery, datos y journey de punta a punta' },
      { title: 'Ejecución', text: 'Agentes de IA, automatización y delivery a escala' },
    ],
    results: 'Resultados',
  },
  summary: {
    title: 'En resumen',
    text: 'Luiz Filipe Noman es AI Product Lead y Head de Producto, con más de 10 años liderando productos digitales de alta complejidad en SaaS conversacional, fintech, salud y e-commerce. Hoy lidera el dominio Cross de Octadesk (LWSA): WOZ, el motor de agentes de IA generativa (LLMs, RAG, tool calling y MCP), las integraciones y automatizaciones, la alianza con Meta y los nuevos canales. Ha estructurado operaciones de producto desde cero y liderado equipos de hasta 25 personas.',
    facts: [
      { label: 'Rol actual', value: 'AI Domain Product Lead en Octadesk (LWSA), al frente del dominio Cross desde sep/2026' },
      { label: 'Especialidades', value: 'Agentes de IA e IA generativa, SaaS conversacional, pagos y crédito, datos y CDP, e-commerce' },
      { label: 'Trayectoria', value: '10+ años, 40+ proyectos liderados, 5M+ usuarios impactados' },
      { label: 'Formación', value: 'Posgrado en IA (UFV), MBA en IA y Data Science (PUC-RS), Sistemas de Información (UFVJM)' },
      { label: 'Ubicación', value: 'Ribeirão Preto – SP, Brasil' },
      { label: 'Idiomas', value: 'Portugués (nativo), inglés (intermedio avanzado) y español (intermedio)' },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    intro: 'Respuestas directas sobre mi trayectoria.',
    items: [
      {
        q: '¿Cuál es tu experiencia con agentes de IA y LLMs?',
        a: 'Lidero WOZ, el motor de agentes de IA generativa de Octadesk, y diseñé WOZ 4: prompt único con tool calling nativo (function calling), RAG con embeddings y base de datos vectorial, guardrails y memoria de sesión. También trabajo con reranking, búsqueda híbrida, fine-tuning, multiagentes, MCP, multi-LLM, ingeniería de prompt y de contexto, observabilidad y gobernanza de IA con LGPD.',
      },
      {
        q: '¿Cómo mides la calidad de un producto de IA?',
        a: 'Con métricas de calidad de respuesta, tasa de resolución y costo mensual, apoyadas en pruebas de los agentes (evals), pruebas A/B de prompts y modelos, revisión humana (human-in-the-loop) y observabilidad del pipeline. El enrutamiento de modelos por complejidad equilibra calidad y costo de inferencia.',
      },
      {
        q: '¿Qué equipos has liderado?',
        a: 'Un área de producto de 25 personas en Mais TODOS, con PMs, POs, QA, UX, UI, UX Writing y UX Research, y un equipo de 14 personas en Loja do Mecânico. Hoy lidero los cuatro pods del dominio Cross en Octadesk: IA, integraciones y automatizaciones, Meta y canales.',
      },
    ],
  },
  cv: {
    nav: 'CV',
    title: 'CV de Luiz Filipe Noman | AI Product Lead',
    description: 'CV completo: AI Product Lead y Head de Producto con experiencia en IA generativa, agentes de IA, LLMs, pagos y liderazgo de producto.',
    summaryTitle: 'Resumen profesional',
    summary:
      'AI Product Lead y Head de Producto con más de 10 años de experiencia en gestión de productos: SaaS conversacional, fintech, salud, e-commerce y marketplace de alto volumen. Actualmente lidero el dominio Cross de Octadesk (LWSA): agentes de IA, integraciones y automatizaciones, la alianza con Meta y los nuevos canales. Llevo la IA generativa de la estrategia a la operación, con agentes en producción basados en LLMs, RAG, tool calling y MCP, con guardrails, evals, observabilidad y gobernanza. Armé equipos desde cero, lideré hasta 25 personas y entrego productos con resultados medidos en conversión, ingresos y costo.',
    experienceTitle: 'Experiencia profesional',
    educationTitle: 'Formación académica',
    certsTitle: 'Certificaciones',
    coursesTitle: 'Cursos',
    skillsTitle: 'Competencias',
    toolsTitle: 'Herramientas',
    languagesTitle: 'Idiomas',
    location: 'Ribeirão Preto – SP, Brasil',
  },
};

// Primeira pergunta: a definição do perfil em terceira pessoa, visível na página. É o trecho que o Google e os
// assistentes de IA citam quando alguém pergunta quem ele é (o mesmo texto do resumo, então não diverge).
const who: Record<Lang, string> = { pt: 'Quem é Luiz Filipe Noman?', en: 'Who is Luiz Filipe Noman?', es: '¿Quién es Luiz Filipe Noman?' };
for (const [lang, x] of Object.entries({ pt, en, es }) as [Lang, Extra][]) x.faq.items.unshift({ q: who[lang], a: x.summary.text });

export const extra: Record<Lang, Extra> = { pt, en, es };
