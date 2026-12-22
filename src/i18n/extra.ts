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
    intro: string;
    download: string;
    back: string;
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
      { label: 'Localização', value: 'Bebedouro – SP, Brasil' },
      { label: 'Idiomas', value: 'Português (nativo), inglês (intermediário avançado) e espanhol (intermediário)' },
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    intro: 'Respostas diretas sobre a minha trajetória.',
    items: [
      {
        q: 'Quem é Luiz Filipe Noman?',
        a: 'AI Product Lead e Head de Produto brasileiro, com mais de 10 anos de experiência em SaaS conversacional, fintech, saúde e e-commerce de alto volume. Hoje é AI Domain Product Lead na Octadesk (grupo LWSA) e lidera o domínio Cross, que reúne os pods de IA, integrações e automações, Meta e canais.',
      },
      {
        q: 'Que experiência ele tem com agentes de IA e LLMs?',
        a: 'Lidera o WOZ, motor de agentes de IA generativa da Octadesk, e concebeu o WOZ 4: arquitetura de prompt único com tool calling nativo (function calling), RAG com embeddings e banco vetorial, guardrails e memória de sessão. Também trabalha com reranking, busca híbrida, fine-tuning, multiagentes, MCP, multi-LLM, engenharia de prompt e de contexto, observabilidade e governança de IA com LGPD.',
      },
      {
        q: 'Como ele mede a qualidade de um produto de IA?',
        a: 'Com métricas de qualidade de resposta, taxa de resolução e custo mensal, apoiadas em testes dos agentes (evals), testes A/B de prompts e modelos, revisão humana (human-in-the-loop) e observabilidade do pipeline. O roteamento de modelos por complexidade equilibra qualidade e custo de inferência.',
      },
      {
        q: 'Em quais setores ele já atuou?',
        a: 'SaaS B2B de atendimento conversacional, fintech (pagamentos, crédito, antifraude e banking), saúde, e-commerce e varejo omnichannel, em operações B2B, B2C e B2B2C.',
      },
      {
        q: 'Que times ele já liderou?',
        a: 'Uma área de produto de 25 pessoas na Mais TODOS, com PMs, POs, QA, UX, UI, UX Writing e UX Research, e um time de 14 pessoas na Loja do Mecânico. Hoje lidera os quatro pods do domínio Cross na Octadesk: IA, integrações e automações, Meta e canais.',
      },
      {
        q: 'Qual é a formação dele e quais idiomas ele fala?',
        a: 'Pós-graduação em Inteligência Artificial pela UFV (2026), MBA em IA, Data Science e Big Data pela PUC-RS e graduação em Sistemas de Informação pela UFVJM. Tem certificações como PMP, SAFe 6 Agilist, CSPO e PSM I. Fala português (nativo), inglês (intermediário avançado) e espanhol (intermediário).',
      },
    ],
  },
  cv: {
    nav: 'Currículo',
    title: 'Currículo de Luiz Filipe Noman | AI Product Lead',
    description: 'Currículo completo: AI Product Lead e Head de Produto com experiência em IA generativa, agentes de IA, LLMs, pagamentos e liderança de produto.',
    intro: 'Currículo completo de Luiz Filipe Noman, também em PDF.',
    download: 'Baixar em PDF',
    back: 'Voltar ao site',
    summaryTitle: 'Resumo profissional',
    summary:
      'AI Product Lead e Head de Produto com mais de 10 anos de experiência em SaaS conversacional, fintech, saúde e e-commerce de alto volume. Lidero estratégia, discovery e entrega de produtos com IA generativa: agentes de IA com LLMs, RAG, tool calling e MCP, com guardrails, avaliação de qualidade (evals), observabilidade, governança e controle do custo de inferência. Experiência sólida em pagamentos, crédito, plataformas de dados (CDP), integrações e automações. Estruturei áreas de produto do zero, liderei times multidisciplinares de até 25 pessoas e entrego resultado medido em conversão, receita e custo.',
    experienceTitle: 'Experiência profissional',
    educationTitle: 'Formação acadêmica',
    certsTitle: 'Certificações',
    coursesTitle: 'Cursos',
    skillsTitle: 'Competências',
    toolsTitle: 'Ferramentas',
    languagesTitle: 'Idiomas',
    location: 'Bebedouro – SP, Brasil',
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
      { label: 'Location', value: 'Bebedouro – SP, Brazil' },
      { label: 'Languages', value: 'Portuguese (native), English (upper intermediate) and Spanish (intermediate)' },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    intro: 'Straight answers about my career.',
    items: [
      {
        q: 'Who is Luiz Filipe Noman?',
        a: 'A Brazilian AI Product Lead and Head of Product with more than 10 years of experience in conversational SaaS, fintech, healthcare and high-volume e-commerce. He is currently AI Domain Product Lead at Octadesk (LWSA group), leading the Cross domain, which brings together the AI, integrations and automation, Meta and channels pods.',
      },
      {
        q: 'What experience does he have with AI agents and LLMs?',
        a: 'He leads WOZ, Octadesk’s generative AI agent engine, and designed WOZ 4: a single-prompt architecture with native tool calling (function calling), RAG with embeddings and a vector database, guardrails and session memory. He also works with reranking, hybrid search, fine-tuning, multi-agent systems, MCP, multi-LLM, prompt and context engineering, observability and AI governance under LGPD, Brazil’s data protection law.',
      },
      {
        q: 'How does he measure the quality of an AI product?',
        a: 'With answer-quality metrics, resolution rate and monthly cost, supported by agent testing (evals), A/B testing of prompts and models, human-in-the-loop review and pipeline observability. Model routing by complexity balances quality and inference cost.',
      },
      {
        q: 'Which industries has he worked in?',
        a: 'B2B conversational customer service SaaS, fintech (payments, credit, fraud prevention and banking), healthcare, e-commerce and omnichannel retail, across B2B, B2C and B2B2C operations.',
      },
      {
        q: 'What teams has he led?',
        a: 'A 25-person product organization at Mais TODOS, with PMs, POs, QA, UX, UI, UX Writing and UX Research, and a 14-person team at Loja do Mecânico. Today he leads the four pods of the Cross domain at Octadesk: AI, integrations and automation, Meta and channels.',
      },
      {
        q: 'What is his education and which languages does he speak?',
        a: 'A postgraduate degree in Artificial Intelligence from UFV (2026), an MBA in AI, Data Science and Big Data from PUC-RS and a bachelor’s degree in Information Systems from UFVJM. Certifications include PMP, SAFe 6 Agilist, CSPO and PSM I. He speaks Portuguese (native), English (upper intermediate) and Spanish (intermediate).',
      },
    ],
  },
  cv: {
    nav: 'Resume',
    title: 'Luiz Filipe Noman Resume | AI Product Lead',
    description: 'Full resume: AI Product Lead and Head of Product experienced in generative AI, AI agents, LLMs, payments and product leadership.',
    intro: 'Luiz Filipe Noman’s full resume, also available as a PDF.',
    download: 'Download PDF',
    back: 'Back to the site',
    summaryTitle: 'Professional summary',
    summary:
      'AI Product Lead and Head of Product with more than 10 years of experience in conversational SaaS, fintech, healthcare and high-volume e-commerce. I lead strategy, discovery and delivery of generative AI products: AI agents built on LLMs, RAG, tool calling and MCP, with guardrails, evals, observability, governance and inference cost control. Solid background in payments, credit, data platforms (CDP), integrations and automation. I have built product organizations from scratch, led cross-functional teams of up to 25 people and deliver results measured in conversion, revenue and cost.',
    experienceTitle: 'Professional experience',
    educationTitle: 'Education',
    certsTitle: 'Certifications',
    coursesTitle: 'Courses',
    skillsTitle: 'Skills',
    toolsTitle: 'Tools',
    languagesTitle: 'Languages',
    location: 'Bebedouro – SP, Brazil',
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
      { label: 'Ubicación', value: 'Bebedouro – SP, Brasil' },
      { label: 'Idiomas', value: 'Portugués (nativo), inglés (intermedio avanzado) y español (intermedio)' },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    intro: 'Respuestas directas sobre mi trayectoria.',
    items: [
      {
        q: '¿Quién es Luiz Filipe Noman?',
        a: 'AI Product Lead y Head de Producto brasileño, con más de 10 años de experiencia en SaaS conversacional, fintech, salud y e-commerce de alto volumen. Hoy es AI Domain Product Lead en Octadesk (grupo LWSA) y lidera el dominio Cross, que reúne los pods de IA, integraciones y automatizaciones, Meta y canales.',
      },
      {
        q: '¿Qué experiencia tiene con agentes de IA y LLMs?',
        a: 'Lidera WOZ, el motor de agentes de IA generativa de Octadesk, y diseñó WOZ 4: arquitectura de prompt único con tool calling nativo (function calling), RAG con embeddings y base de datos vectorial, guardrails y memoria de sesión. También trabaja con reranking, búsqueda híbrida, fine-tuning, multiagentes, MCP, multi-LLM, ingeniería de prompts y de contexto, observabilidad y gobernanza de IA con LGPD, la ley brasileña de protección de datos.',
      },
      {
        q: '¿Cómo mide la calidad de un producto de IA?',
        a: 'Con métricas de calidad de respuesta, tasa de resolución y costo mensual, apoyadas en pruebas de los agentes (evals), pruebas A/B de prompts y modelos, revisión humana (human-in-the-loop) y observabilidad del pipeline. El enrutamiento de modelos por complejidad equilibra calidad y costo de inferencia.',
      },
      {
        q: '¿En qué sectores ha trabajado?',
        a: 'SaaS B2B de atención conversacional, fintech (pagos, crédito, antifraude y banking), salud, e-commerce y retail omnicanal, en operaciones B2B, B2C y B2B2C.',
      },
      {
        q: '¿Qué equipos ha liderado?',
        a: 'Un área de producto de 25 personas en Mais TODOS, con PMs, POs, QA, UX, UI, UX Writing y UX Research, y un equipo de 14 personas en Loja do Mecânico. Hoy lidera los cuatro pods del dominio Cross en Octadesk: IA, integraciones y automatizaciones, Meta y canales.',
      },
      {
        q: '¿Cuál es su formación y qué idiomas habla?',
        a: 'Posgrado en Inteligencia Artificial por la UFV (2026), MBA en IA, Data Science y Big Data por la PUC-RS y grado en Sistemas de Información por la UFVJM. Tiene certificaciones como PMP, SAFe 6 Agilist, CSPO y PSM I. Habla portugués (nativo), inglés (intermedio avanzado) y español (intermedio).',
      },
    ],
  },
  cv: {
    nav: 'CV',
    title: 'CV de Luiz Filipe Noman | AI Product Lead',
    description: 'CV completo: AI Product Lead y Head de Producto con experiencia en IA generativa, agentes de IA, LLMs, pagos y liderazgo de producto.',
    intro: 'CV completo de Luiz Filipe Noman, también en PDF.',
    download: 'Descargar en PDF',
    back: 'Volver al sitio',
    summaryTitle: 'Resumen profesional',
    summary:
      'AI Product Lead y Head de Producto con más de 10 años de experiencia en SaaS conversacional, fintech, salud y e-commerce de alto volumen. Lidero estrategia, discovery y entrega de productos con IA generativa: agentes de IA con LLMs, RAG, tool calling y MCP, con guardrails, evaluación de calidad (evals), observabilidad, gobernanza y control del costo de inferencia. Sólida experiencia en pagos, crédito, plataformas de datos (CDP), integraciones y automatizaciones. Estructuré áreas de producto desde cero, lideré equipos multidisciplinarios de hasta 25 personas y entrego resultados medidos en conversión, ingresos y costo.',
    experienceTitle: 'Experiencia profesional',
    educationTitle: 'Formación académica',
    certsTitle: 'Certificaciones',
    coursesTitle: 'Cursos',
    skillsTitle: 'Competencias',
    toolsTitle: 'Herramientas',
    languagesTitle: 'Idiomas',
    location: 'Bebedouro – SP, Brasil',
  },
};

export const extra: Record<Lang, Extra> = { pt, en, es };
