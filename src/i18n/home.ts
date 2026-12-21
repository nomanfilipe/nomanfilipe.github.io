// Textos da página inicial. O detalhe completo de cada cargo continua em pt.ts, en.ts e es.ts
// (usado no currículo em texto /cv/ e no PDF). O que estiver entre **asteriscos** aparece em destaque.
import type { Lang } from './shared';

export type Passage = {
  company: string;
  /** Iniciais mostradas no selo da empresa. */
  initials: string;
  tone: 'blue' | 'orange' | 'green' | 'violet';
  period: string;
  place: string;
  role: string;
  text: string;
  wins?: string[];
  tags: string[];
};

export type HomeCase = { key: 'voos' | 'danfe' | 'retiro'; title: string; text: string; link?: string };

export type HomeContent = {
  role: string;
  pitch: string;
  cta: { linkedin: string; resume: string };
  focusTitle: string;
  focus: string[];
  nav: { journey: string; cases: string; blog: string; cv: string; contact: string };
  journey: { title: string; intro: string; winsLabel: string; items: Passage[] };
  cases: { title: string; intro: string; visit: string; items: HomeCase[] };
  education: {
    title: string;
    items: { course: string; school: string; year: string }[];
    certsTitle: string;
  };
  quotes: { title: string; items: { key: 'nayara' | 'marilia' | 'vinicius' | 'fernanda'; text: string }[] };
  posts: { title: string; all: string };
  contact: { title: string; text: string };
};

const pt: HomeContent = {
  role: 'AI Product Lead | Group Product Manager',
  pitch:
    'Product leader com 14+ anos em SaaS conversacional, fintech e e-commerce. Hoje lidero a frente de **agentes de IA** da Octadesk (LWSA), a parceria com a **Meta** e os **novos canais**. Já levei produtos do zero a **milhões de usuários** e a **milhões em receita**, montei áreas de produto de até **25 pessoas** e entrego resultado medido em conversão, receita e custo.',
  cta: { linkedin: 'LinkedIn', resume: 'Currículo em texto' },
  focusTitle: 'Especialidades',
  focus: [
    'Agentes de IA',
    'LLMs e IA generativa',
    'SaaS B2B',
    'Meta e WhatsApp Business Platform',
    'Novos canais (RCS, Telegram)',
    'Pagamentos e crédito',
    'Dados e CDP',
    'Product Strategy e Discovery',
    'OKRs e roadmap',
    'Go-to-Market',
    'Liderança de times de produto',
  ],
  nav: { journey: 'Trajetória', cases: 'Cases', blog: 'Blog', cv: 'Currículo', contact: 'Contato' },
  journey: {
    title: 'Trajetória',
    intro: 'Produtos digitais de alta complexidade em IA, fintech e varejo, do discovery ao resultado.',
    winsLabel: 'Principais entregas',
    items: [
      {
        company: 'Octadesk (LWSA)',
        initials: 'OC',
        tone: 'blue',
        period: '2026 – hoje',
        place: 'São Paulo, híbrido',
        role: 'Product Lead, domínio Cross de IA',
        text: 'Lidero o domínio Cross da Octadesk, SaaS de atendimento conversacional e BSP oficial da Meta: a frente de agentes de IA, a parceria com a Meta e seus programas de incentivo, os novos canais e as integrações. Comando squads de produto, design e engenharia, com GTM e interface direta com o C-Level.',
        wins: [
          '**Agentes de IA:** lidero o WOZ, motor de agentes de IA generativa da Octadesk. Concebi o WOZ 4, com prompt único, tool-calling nativo, RAG e memória de sessão: **+30 p.p.** na taxa de resolução e **−30%** no custo mensal do produto.',
          '**Meta e incentivos:** sou responsável pela frente Meta como BSP oficial do WhatsApp Business Platform e pelos projetos dos programas de incentivo da Meta, como Meta Business Agent, API de orquestração de conversas e WhatsApp Payments.',
          '**Novos canais:** lançamento de RCS e Telegram, com disparo e atendimento conversacional, e pagamentos integrados ao WhatsApp, Instagram, RCS e Telegram.',
          '**Plataforma de IA:** Assistente de IA que cria e otimiza agentes com integrações HTTP; BYOK, multi-LLM e roteamento de modelos por complexidade; governança de IA com métricas de qualidade, observabilidade e LGPD.',
          '**Dados:** CDP (Customer Data Platform) interno, com motor de score e segmentação de clientes.',
        ],
        tags: ['Agentes de IA', 'LLM', 'Tool calling', 'RAG', 'Meta', 'WhatsApp Business', 'RCS', 'CDP', 'GTM'],
      },
      {
        company: 'Loja do Mecânico',
        initials: 'LM',
        tone: 'orange',
        period: '2023 – 2025',
        place: 'Barueri – SP',
        role: 'Group Product Manager (antes Product Manager)',
        text: 'Liderei a estratégia de produto dos canais digitais e omnichannel (e-commerce, app, lojas físicas, PDV e televendas) do maior e-commerce de máquinas e ferramentas do Brasil. Time de 14 pessoas entre PMs, POs e UX/UI, com roadmap guiado por OKRs e governança de CAPEX e OPEX.',
        wins: [
          '**IA no catálogo:** ficha técnica própria com IA para classificar, extrair e padronizar dados: **R$ 900 mil por ano** a menos com solução terceira e **28%** menos tempo de cadastro.',
          '**IA conversacional:** assistente com PLN e IA generativa na página de produto: **+5 p.p.** de conversão (PDP → carrinho).',
          '**Pagamentos e antifraude:** **+5 p.p.** em cartão de crédito, **R$ 1,2 milhão** a menos em chargeback e conciliação de recebíveis de **50% para 84%**.',
          '**Crédito B2B:** motor de crédito próprio que aumentou as vendas B2B em **30%**.',
          '**CRM e Martech:** carrinho abandonado via WhatsApp com **+400%** de receita e unificação de dados cross-channel com **−10%** nos custos de marketing.',
          '**UGC com IA:** avaliações com fotos, vídeos e resumos gerados por IA: **+316%** de avaliações por mês.',
        ],
        tags: ['E-commerce', 'Omnichannel', 'IA generativa', 'Pagamentos', 'Antifraude', 'Crédito', 'Martech', 'OKRs'],
      },
      {
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        initials: 'MT',
        tone: 'green',
        period: '2019 – 2023',
        place: 'Ribeirão Preto – SP',
        role: 'Diretor de Produtos (antes Group PM e Product Manager)',
        text: 'Fiz o 0 a 1 da startup de tecnologia do grupo: estruturei o portfólio de produtos, a esteira de discovery e delivery e a área de produto, que chegou a 25 pessoas (PMs, POs, QA, UX, UI, UX Writing e UX Research), em reporte direto ao C-Level.',
        wins: [
          '**Crescimento:** startup de **zero a 7 dígitos de faturamento em 2 anos**.',
          '**SuperApp:** wallet B2C Cartão de TODOS, do **zero a 4 milhões de usuários**, integrada ao ERP de saúde, com **500 mil+** consultas agendadas por mês e resultados de exames no app.',
          '**Pagamentos:** todo o ecossistema, com gateway certificado PCI-DSS, motor de recorrência que transaciona **10 dígitos por ano** e cashback closed loop com private label, POS e parceiros como Raia Drogasil, Ultragaz e TIM.',
          '**Crédito e banking:** motor de crédito B2C para procedimentos médicos e odontológicos (**~R$ 10 milhões por ano**) e contas digitais PF e PJ via BaaS.',
        ],
        tags: ['0 a 1', 'SuperApp', 'Fintech', 'Healthtech', 'Gateway', 'PCI-DSS', 'Cashback', 'BaaS', 'Liderança'],
      },
      {
        company: 'Genialsoft',
        initials: 'GS',
        tone: 'violet',
        period: '2014 – 2018',
        place: 'Belo Horizonte – MG',
        role: 'Gerente de Projetos de Tecnologia',
        text: 'Gestão de projetos de software de ponta a ponta (escopo, cronograma, orçamento, riscos e qualidade) para indústria, alimentos, gás, segurança e saúde, com clientes como PifPaf, Promed e Gasox. Módulos sob medida, otimização de fluxos e homologação das entregas com o cliente.',
        tags: ['Gestão de projetos', 'B2B', 'CRM', 'Portais B2B2C'],
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Projetos próprios com IA, do problema ao produto no ar.',
    visit: 'Ver projeto',
    items: [
      {
        key: 'voos',
        title: 'Monitor de voos de Ribeirão Preto',
        text: 'Coletor em Python que consulta o Google Voos 3 vezes por dia para 28 destinos, guarda o histórico de preços e publica um painel com o menor preço por destino e avisos de queda. Roda de graça no GitHub. Do zero ao ar em um dia.',
        link: 'https://voos.filipenoman.com.br/',
      },
      {
        key: 'danfe',
        title: 'XML de NF-e em PDF',
        text: 'Ferramenta e API pública gratuitas que transformam o XML da nota fiscal em PDF do DANFE com link público. MVP no ar em menos de 24 horas.',
        link: 'https://danfe-magic-maker.lovable.app/',
      },
      {
        key: 'retiro',
        title: 'Retiro Mariah 2026',
        text: 'Site de evento com venda de ingressos, pagamento pelo Mercado Pago e painel de administração. No ar em 48 horas.',
        link: 'https://retiromariah.com.br/',
      },
    ],
  },
  education: {
    title: 'Formação e certificações',
    items: [
      { course: 'Pós-graduação em Inteligência Artificial e Computacional', school: 'UFV', year: 'em andamento' },
      { course: 'MBA em Inteligência Artificial, Data Science e Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Graduação em Sistemas de Informação', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certificações',
  },
  quotes: {
    title: 'Quem trabalhou comigo',
    items: [
      { key: 'fernanda', text: 'Sob sua gestão, ele estruturou a nossa área do zero, transformando processos em uma esteira ágil e de alta qualidade.' },
      { key: 'marilia', text: 'Como líder, o Filipe tem uma capacidade única de desenvolver as pessoas.' },
      { key: 'nayara', text: 'É capaz de traçar estratégias de longo prazo, assim como fazer entregas rápidas de resultado.' },
    ],
  },
  posts: { title: 'Blog', all: 'Ver todos os posts' },
  contact: {
    title: 'Vamos conversar?',
    text: 'Aberto a conversas sobre produto, IA e novos desafios de liderança.',
  },
};

const en: HomeContent = {
  role: 'AI Product Lead | Group Product Manager',
  pitch:
    'Product leader with 14+ years in conversational SaaS, fintech and e-commerce. Today I lead **AI agents** at Octadesk (LWSA), the **Meta** partnership and **new channels**. I have taken products from zero to **millions of users** and **millions in revenue**, built product organizations of up to **25 people** and deliver results measured in conversion, revenue and cost.',
  cta: { linkedin: 'LinkedIn', resume: 'Text resume' },
  focusTitle: 'Focus areas',
  focus: [
    'AI agents',
    'LLMs and generative AI',
    'B2B SaaS',
    'Meta and WhatsApp Business Platform',
    'New channels (RCS, Telegram)',
    'Payments and credit',
    'Data and CDP',
    'Product strategy and discovery',
    'OKRs and roadmap',
    'Go-to-market',
    'Product team leadership',
  ],
  nav: { journey: 'Experience', cases: 'Cases', blog: 'Blog', cv: 'Resume', contact: 'Contact' },
  journey: {
    title: 'Experience',
    intro: 'Complex digital products in AI, fintech and retail, from discovery to results.',
    winsLabel: 'Key results',
    items: [
      {
        company: 'Octadesk (LWSA)',
        initials: 'OC',
        tone: 'blue',
        period: '2026 – now',
        place: 'São Paulo, hybrid',
        role: 'Product Lead, Cross AI domain',
        text: 'I lead the Cross domain at Octadesk, a conversational customer service SaaS and official Meta BSP: AI agents, the Meta partnership and its incentive programs, new channels and integrations. I run product, design and engineering squads, own go-to-market and work directly with the C-level.',
        wins: [
          '**AI agents:** I lead WOZ, Octadesk’s generative AI agent engine. I designed WOZ 4, with a single prompt, native tool calling, RAG and session memory: **+30 p.p.** in resolution rate and **−30%** in the product’s monthly cost.',
          '**Meta and incentives:** I own the Meta front as an official WhatsApp Business Platform BSP and the projects under Meta’s incentive programs, such as Meta Business Agent, the conversation orchestration API and WhatsApp Payments.',
          '**New channels:** launched RCS and Telegram for outbound and conversational messaging, with payments built into WhatsApp, Instagram, RCS and Telegram.',
          '**AI platform:** an AI Assistant that builds and tunes agents with HTTP integrations; BYOK, multi-LLM and model routing by complexity; AI governance with quality metrics, observability and LGPD compliance.',
          '**Data:** internal CDP (Customer Data Platform) with a scoring and customer segmentation engine.',
        ],
        tags: ['AI agents', 'LLM', 'Tool calling', 'RAG', 'Meta', 'WhatsApp Business', 'RCS', 'CDP', 'GTM'],
      },
      {
        company: 'Loja do Mecânico',
        initials: 'LM',
        tone: 'orange',
        period: '2023 – 2025',
        place: 'Barueri, Brazil',
        role: 'Group Product Manager (previously Product Manager)',
        text: 'I led product strategy for the digital and omnichannel channels (e-commerce, app, stores, POS and telesales) of Brazil’s largest machinery and tools e-commerce. A team of 14 PMs, POs and UX/UI designers, with an OKR-driven roadmap and CAPEX and OPEX governance.',
        wins: [
          '**AI in the catalog:** our own AI-built product data sheet to classify, extract and standardize data: **R$ 900k per year** saved on a third-party tool and **28%** less time to register products.',
          '**Conversational AI:** an NLP and generative AI assistant on product pages: **+5 p.p.** conversion (PDP → cart).',
          '**Payments and anti-fraud:** **+5 p.p.** in credit card payments, **R$ 1.2 million** less in chargebacks and receivables reconciliation from **50% to 84%**.',
          '**B2B credit:** an in-house credit engine that grew B2B sales by **30%**.',
          '**CRM and martech:** abandoned cart recovery via WhatsApp with **+400%** revenue, and cross-channel data unification that cut marketing costs by **10%**.',
          '**AI-powered UGC:** reviews with photos, videos and AI-generated summaries: **+316%** reviews per month.',
        ],
        tags: ['E-commerce', 'Omnichannel', 'Generative AI', 'Payments', 'Anti-fraud', 'Credit', 'Martech', 'OKRs'],
      },
      {
        company: 'Mais TODOS (Cartão de TODOS Group)',
        initials: 'MT',
        tone: 'green',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brazil',
        role: 'Director of Products (previously Group PM and Product Manager)',
        text: 'I took the group’s technology startup from 0 to 1: I set up the product portfolio, the discovery and delivery pipeline and the product organization, which grew to 25 people (PMs, POs, QA, UX, UI, UX writing and UX research), reporting directly to the C-level.',
        wins: [
          '**Growth:** startup from **zero to 7-digit revenue in 2 years**.',
          '**SuperApp:** the Cartão de TODOS B2C wallet, from **zero to 4 million users**, integrated with the healthcare ERP, with **500k+** appointments booked per month and test results in the app.',
          '**Payments:** the whole ecosystem, with a PCI-DSS certified gateway, a recurring billing engine processing **10 digits a year** and closed-loop cashback with private label, POS and partners such as Raia Drogasil, Ultragaz and TIM.',
          '**Credit and banking:** a B2C credit engine for medical and dental procedures (**~R$ 10 million a year**) and personal and business digital accounts via BaaS.',
        ],
        tags: ['0 to 1', 'SuperApp', 'Fintech', 'Healthtech', 'Gateway', 'PCI-DSS', 'Cashback', 'BaaS', 'Leadership'],
      },
      {
        company: 'Genialsoft',
        initials: 'GS',
        tone: 'violet',
        period: '2014 – 2018',
        place: 'Belo Horizonte, Brazil',
        role: 'Technology Project Manager',
        text: 'End-to-end software project management (scope, schedule, budget, risk and quality) for industry, food, gas, security and healthcare, for clients such as PifPaf, Promed and Gasox. Custom modules, workflow optimization and acceptance testing with clients.',
        tags: ['Project management', 'B2B', 'CRM', 'B2B2C portals'],
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Side projects with AI, from problem to product in production.',
    visit: 'See project',
    items: [
      {
        key: 'voos',
        title: 'Flight monitor from Ribeirão Preto',
        text: 'A Python collector that checks Google Flights 3 times a day for 28 destinations, keeps price history and publishes a dashboard with the lowest fare per destination and price drop alerts. Runs for free on GitHub. From zero to live in one day.',
        link: 'https://voos.filipenoman.com.br/',
      },
      {
        key: 'danfe',
        title: 'NF-e XML to PDF',
        text: 'A free tool and public API that turn Brazilian invoice XML into a DANFE PDF with a public link. MVP live in under 24 hours.',
        link: 'https://danfe-magic-maker.lovable.app/',
      },
      {
        key: 'retiro',
        title: 'Retiro Mariah 2026',
        text: 'Event website with ticket sales, Mercado Pago payments and an admin panel. Live in 48 hours.',
        link: 'https://retiromariah.com.br/',
      },
    ],
  },
  education: {
    title: 'Education and certifications',
    items: [
      { course: 'Postgraduate in Artificial and Computational Intelligence', school: 'UFV', year: 'in progress' },
      { course: 'MBA in Artificial Intelligence, Data Science and Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Bachelor’s in Information Systems', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certifications',
  },
  quotes: {
    title: 'What colleagues say',
    items: [
      { key: 'fernanda', text: 'Under his management, he built our area from scratch, transforming processes into an agile, high-quality pipeline.' },
      { key: 'marilia', text: 'As a leader, Filipe has a unique ability to develop people.' },
      { key: 'nayara', text: 'He is able to develop long-term strategies, as well as make quick deliveries of results.' },
    ],
  },
  posts: { title: 'Blog', all: 'See all posts' },
  contact: {
    title: 'Let’s talk',
    text: 'Open to conversations about product, AI and new leadership challenges.',
  },
};

const es: HomeContent = {
  role: 'AI Product Lead | Group Product Manager',
  pitch:
    'Product leader con 14+ años en SaaS conversacional, fintech y e-commerce. Hoy lidero el frente de **agentes de IA** de Octadesk (LWSA), la alianza con **Meta** y los **nuevos canales**. Llevé productos de cero a **millones de usuarios** y **millones en ingresos**, armé áreas de producto de hasta **25 personas** y entrego resultados medidos en conversión, ingresos y costo.',
  cta: { linkedin: 'LinkedIn', resume: 'CV en texto' },
  focusTitle: 'Especialidades',
  focus: [
    'Agentes de IA',
    'LLMs e IA generativa',
    'SaaS B2B',
    'Meta y WhatsApp Business Platform',
    'Nuevos canales (RCS, Telegram)',
    'Pagos y crédito',
    'Datos y CDP',
    'Product Strategy y Discovery',
    'OKRs y roadmap',
    'Go-to-Market',
    'Liderazgo de equipos de producto',
  ],
  nav: { journey: 'Trayectoria', cases: 'Cases', blog: 'Blog', cv: 'CV', contact: 'Contacto' },
  journey: {
    title: 'Trayectoria',
    intro: 'Productos digitales de alta complejidad en IA, fintech y retail, del discovery al resultado.',
    winsLabel: 'Principales entregas',
    items: [
      {
        company: 'Octadesk (LWSA)',
        initials: 'OC',
        tone: 'blue',
        period: '2026 – hoy',
        place: 'São Paulo, híbrido',
        role: 'Product Lead, dominio Cross de IA',
        text: 'Lidero el dominio Cross de Octadesk, SaaS de atención conversacional y BSP oficial de Meta: el frente de agentes de IA, la alianza con Meta y sus programas de incentivos, los nuevos canales y las integraciones. Dirijo squads de producto, diseño e ingeniería, con GTM e interlocución directa con el C-Level.',
        wins: [
          '**Agentes de IA:** lidero WOZ, el motor de agentes de IA generativa de Octadesk. Diseñé WOZ 4, con prompt único, tool calling nativo, RAG y memoria de sesión: **+30 p.p.** en la tasa de resolución y **−30%** en el costo mensual del producto.',
          '**Meta e incentivos:** soy responsable del frente Meta como BSP oficial de WhatsApp Business Platform y de los proyectos de los programas de incentivos de Meta, como Meta Business Agent, la API de orquestación de conversaciones y WhatsApp Payments.',
          '**Nuevos canales:** lanzamiento de RCS y Telegram, con envíos masivos y atención conversacional, y pagos integrados en WhatsApp, Instagram, RCS y Telegram.',
          '**Plataforma de IA:** Asistente de IA que crea y optimiza agentes con integraciones HTTP; BYOK, multi-LLM y enrutamiento de modelos por complejidad; gobernanza de IA con métricas de calidad, observabilidad y LGPD.',
          '**Datos:** CDP (Customer Data Platform) interno, con motor de score y segmentación de clientes.',
        ],
        tags: ['Agentes de IA', 'LLM', 'Tool calling', 'RAG', 'Meta', 'WhatsApp Business', 'RCS', 'CDP', 'GTM'],
      },
      {
        company: 'Loja do Mecânico',
        initials: 'LM',
        tone: 'orange',
        period: '2023 – 2025',
        place: 'Barueri, Brasil',
        role: 'Group Product Manager (antes Product Manager)',
        text: 'Lideré la estrategia de producto de los canales digitales y omnicanal (e-commerce, app, tiendas, PDV y televentas) del mayor e-commerce de máquinas y herramientas de Brasil. Equipo de 14 personas entre PMs, POs y UX/UI, con roadmap guiado por OKRs y gobernanza de CAPEX y OPEX.',
        wins: [
          '**IA en el catálogo:** ficha técnica propia con IA para clasificar, extraer y estandarizar datos: **R$ 900 mil por año** menos en una solución de terceros y **28%** menos tiempo de registro.',
          '**IA conversacional:** asistente con PLN e IA generativa en la página de producto: **+5 p.p.** de conversión (PDP → carrito).',
          '**Pagos y antifraude:** **+5 p.p.** en tarjeta de crédito, **R$ 1,2 millones** menos en contracargos y conciliación de cobros de **50% a 84%**.',
          '**Crédito B2B:** motor de crédito propio que aumentó las ventas B2B en un **30%**.',
          '**CRM y Martech:** carrito abandonado vía WhatsApp con **+400%** de ingresos y unificación de datos cross-channel con **−10%** en costos de marketing.',
          '**UGC con IA:** reseñas con fotos, videos y resúmenes generados por IA: **+316%** de reseñas por mes.',
        ],
        tags: ['E-commerce', 'Omnicanal', 'IA generativa', 'Pagos', 'Antifraude', 'Crédito', 'Martech', 'OKRs'],
      },
      {
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        initials: 'MT',
        tone: 'green',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brasil',
        role: 'Director de Productos (antes Group PM y Product Manager)',
        text: 'Hice el 0 a 1 de la startup de tecnología del grupo: estructuré el portafolio de productos, el flujo de discovery y delivery y el área de producto, que llegó a 25 personas (PMs, POs, QA, UX, UI, UX Writing y UX Research), reportando directamente al C-Level.',
        wins: [
          '**Crecimiento:** startup de **cero a 7 dígitos de facturación en 2 años**.',
          '**SuperApp:** wallet B2C Cartão de TODOS, de **cero a 4 millones de usuarios**, integrada al ERP de salud, con **500 mil+** consultas agendadas por mes y resultados de exámenes en la app.',
          '**Pagos:** todo el ecosistema, con gateway certificado PCI-DSS, motor de recurrencia que transacciona **10 dígitos por año** y cashback closed loop con private label, POS y socios como Raia Drogasil, Ultragaz y TIM.',
          '**Crédito y banca:** motor de crédito B2C para procedimientos médicos y odontológicos (**~R$ 10 millones por año**) y cuentas digitales para personas y empresas vía BaaS.',
        ],
        tags: ['0 a 1', 'SuperApp', 'Fintech', 'Healthtech', 'Gateway', 'PCI-DSS', 'Cashback', 'BaaS', 'Liderazgo'],
      },
      {
        company: 'Genialsoft',
        initials: 'GS',
        tone: 'violet',
        period: '2014 – 2018',
        place: 'Belo Horizonte, Brasil',
        role: 'Gerente de Proyectos de Tecnología',
        text: 'Gestión de proyectos de software de punta a punta (alcance, cronograma, presupuesto, riesgos y calidad) para industria, alimentos, gas, seguridad y salud, con clientes como PifPaf, Promed y Gasox. Módulos a medida, optimización de flujos y homologación de entregas con el cliente.',
        tags: ['Gestión de proyectos', 'B2B', 'CRM', 'Portales B2B2C'],
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Proyectos propios con IA, del problema al producto en producción.',
    visit: 'Ver proyecto',
    items: [
      {
        key: 'voos',
        title: 'Monitor de vuelos desde Ribeirão Preto',
        text: 'Recolector en Python que consulta Google Flights 3 veces al día para 28 destinos, guarda el historial de precios y publica un panel con el menor precio por destino y avisos de baja. Funciona gratis en GitHub. De cero a en línea en un día.',
        link: 'https://voos.filipenoman.com.br/',
      },
      {
        key: 'danfe',
        title: 'XML de NF-e a PDF',
        text: 'Herramienta y API pública gratuitas que convierten el XML de la factura brasileña en PDF del DANFE con enlace público. MVP en línea en menos de 24 horas.',
        link: 'https://danfe-magic-maker.lovable.app/',
      },
      {
        key: 'retiro',
        title: 'Retiro Mariah 2026',
        text: 'Sitio de evento con venta de entradas, pagos por Mercado Pago y panel de administración. En línea en 48 horas.',
        link: 'https://retiromariah.com.br/',
      },
    ],
  },
  education: {
    title: 'Formación y certificaciones',
    items: [
      { course: 'Posgrado en Inteligencia Artificial y Computacional', school: 'UFV', year: 'en curso' },
      { course: 'MBA en Inteligencia Artificial, Data Science y Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Licenciatura en Sistemas de Información', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certificaciones',
  },
  quotes: {
    title: 'Quienes trabajaron conmigo',
    items: [
      { key: 'fernanda', text: 'Bajo su gestión, estructuró nuestra área desde cero, transformando procesos en un flujo ágil y de alta calidad.' },
      { key: 'marilia', text: 'Como líder, Filipe tiene una capacidad única de desarrollar personas.' },
      { key: 'nayara', text: 'Es capaz de trazar estrategias a largo plazo, así como hacer entregas rápidas de resultados.' },
    ],
  },
  posts: { title: 'Blog', all: 'Ver todos los posts' },
  contact: {
    title: '¿Conversamos?',
    text: 'Abierto a conversar sobre producto, IA y nuevos desafíos de liderazgo.',
  },
};

export const home: Record<Lang, HomeContent> = { pt, en, es };
