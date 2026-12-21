// Textos da página inicial: uma passagem por empresa, com um marco e um indicador.
// O detalhe completo de cada cargo continua em pt.ts, en.ts e es.ts (usado no currículo /cv/ e no PDF).
import type { Lang } from './shared';

export type Passage = {
  company: string;
  period: string;
  place: string;
  role: string;
  text: string;
  /** Principais entregas. O que estiver entre **asteriscos** aparece em destaque. */
  wins?: string[];
};

export type HomeCase = { key: 'compras' | 'danfe' | 'retiro'; title: string; text: string; link?: string };

export type HomeContent = {
  role: string;
  lead: string;
  linkedin: string;
  nav: { journey: string; cases: string; blog: string; cv: string; contact: string };
  journey: { title: string; items: Passage[] };
  cases: { title: string; visit: string; items: HomeCase[] };
  education: {
    title: string;
    items: { course: string; school: string; year: string }[];
    certsLabel: string;
    certs: string;
  };
  quotes: { title: string; items: { key: 'nayara' | 'marilia' | 'vinicius' | 'fernanda'; text: string }[] };
  posts: { title: string; all: string };
  contact: { title: string; text: string };
};

const pt: HomeContent = {
  role: 'AI Product Lead e Group Product Manager',
  lead: 'Há 14 anos construo produtos digitais em SaaS conversacional, fintech e varejo. Hoje lidero o WOZ, o motor de agentes de IA da Octadesk.',
  linkedin: 'LinkedIn',
  nav: { journey: 'Trajetória', cases: 'Cases', blog: 'Blog', cv: 'Currículo', contact: 'Contato' },
  journey: {
    title: 'Trajetória',
    items: [
      {
        company: 'Octadesk (LWSA)',
        period: '2026 – hoje',
        place: 'São Paulo, híbrido',
        role: 'Product Lead',
        text: 'SaaS conversacional e BSP oficial da Meta. Lidero o domínio Cross: o WOZ, motor de agentes de IA, integrações e automações, novos canais e dados.',
        wins: [
          'WOZ 4, nova geração do motor de agentes de IA, com prompt único, tool-calling nativo e memória de sessão: **+30 p.p.** na resolução de conversas e **−30%** no custo mensal do produto.',
          'Assistente de IA que cria e otimiza agentes com integrações HTTP, com BYOK, multi-LLM e roteamento de modelos por complexidade.',
          'WhatsApp Payments, API de orquestração de conversas com Meta Business Agent e novos canais (RCS e Telegram).',
          'CDP interno da companhia, com motor de score e segmentação.',
        ],
      },
      {
        company: 'Loja do Mecânico',
        period: '2023 – 2025',
        place: 'Barueri – SP',
        role: 'Product Manager → Group Product Manager',
        text: 'Liderei a estratégia dos canais digitais (site, app, lojas, PDV e televendas) do maior e-commerce de máquinas e ferramentas do Brasil, com um time de 14 pessoas.',
        wins: [
          'Ficha técnica própria feita com IA: **R$ 900 mil por ano** a menos com solução terceira e **28%** menos tempo de cadastro de produtos.',
          'Pagamentos e antifraude: **+5 p.p.** em cartão de crédito, **R$ 1,2 milhão** a menos em chargeback e conciliação de recebíveis de **50% para 84%**.',
          'Motor de crédito próprio: **+30%** nas vendas B2B.',
          'Carrinho abandonado via WhatsApp: **+5 p.p.** de conversão e **+400%** de receita.',
          'Avaliações com fotos, vídeos e resumos gerados por IA: **+316%** de avaliações por mês.',
        ],
      },
      {
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        period: '2019 – 2023',
        place: 'Ribeirão Preto – SP',
        role: 'Product Manager → Diretor de Produtos',
        text: 'Fiz o 0 a 1 de uma startup do grupo: estruturei os produtos, a esteira e a área de produto, que chegou a 25 pessoas.',
        wins: [
          'Faturamento de **zero a 7 dígitos em 2 anos**.',
          'SuperApp Cartão de TODOS, liderado de **zero a 4 milhões de usuários**, integrado às clínicas, com **500 mil+** consultas agendadas por mês.',
          'Todo o ecossistema de pagamentos: gateway com certificação PCI-DSS, motor de recorrência que transaciona **10 dígitos por ano** e cashback closed loop com private label e POS.',
          'Motor de crédito B2C para procedimentos médicos e odontológicos (**~R$ 10 milhões por ano**) e bancos PF e PJ via BaaS.',
        ],
      },
      {
        company: 'Genialsoft',
        period: '2014 – 2018',
        place: 'Belo Horizonte – MG',
        role: 'Gerente de Projetos de Tecnologia',
        text: 'Conduzi projetos de software para indústria, alimentos, gás, segurança e saúde, com clientes como PifPaf, Promed e Gasox.',
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    visit: 'Abrir',
    items: [
      {
        key: 'compras',
        title: 'Inteligência de Compras e Precificação',
        text: 'Plataforma que prevê a demanda, sugere o pedido ideal e compara preços com a concorrência. Conecta em qualquer ERP.',
      },
      {
        key: 'danfe',
        title: 'XML de NF-e em PDF',
        text: 'Ferramenta e API gratuitas que transformam o XML da nota fiscal em PDF do DANFE com link público. No ar em menos de 24 horas.',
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
    title: 'Formação',
    items: [
      { course: 'Pós-graduação em Inteligência Artificial e Computacional', school: 'UFV', year: 'em andamento' },
      { course: 'MBA em Inteligência Artificial, Data Science e Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Sistemas de Informação', school: 'UFVJM', year: '2011' },
    ],
    certsLabel: 'Certificações',
    certs: 'PMP, CAPM, SAFe 6 Agilist, CSPO, PSM I, Flight Levels e ISO 27001.',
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
  contact: { title: 'Contato', text: 'Para conversar sobre produto, IA ou novas oportunidades.' },
};

const en: HomeContent = {
  role: 'AI Product Lead and Group Product Manager',
  lead: 'For 14 years I have built digital products in conversational SaaS, fintech and retail. Today I lead WOZ, the AI agent engine at Octadesk.',
  linkedin: 'LinkedIn',
  nav: { journey: 'Experience', cases: 'Cases', blog: 'Blog', cv: 'Resume', contact: 'Contact' },
  journey: {
    title: 'Experience',
    items: [
      {
        company: 'Octadesk (LWSA)',
        period: '2026 – now',
        place: 'São Paulo, hybrid',
        role: 'Product Lead',
        text: 'Conversational SaaS and official Meta BSP. I lead the Cross domain: WOZ, the AI agent engine, integrations and automations, new channels and data.',
        wins: [
          'WOZ 4, the new generation of the AI agent engine, with a single prompt, native tool calling and session memory: **+30 p.p.** in conversation resolution and **−30%** in the product’s monthly cost.',
          'AI Assistant that builds and tunes agents with HTTP integrations, with BYOK, multi-LLM and model routing by complexity.',
          'WhatsApp Payments, a conversation orchestration API with Meta Business Agent, and new channels (RCS and Telegram).',
          'Internal company CDP with a scoring and segmentation engine.',
        ],
      },
      {
        company: 'Loja do Mecânico',
        period: '2023 – 2025',
        place: 'Barueri, Brazil',
        role: 'Product Manager → Group Product Manager',
        text: 'I led digital channel strategy (website, app, stores, POS and telesales) for Brazil’s largest machinery and tools e-commerce, with a team of 14.',
        wins: [
          'Our own AI-built product data sheet: **R$ 900k per year** saved on a third-party tool and **28%** less time to register products.',
          'Payments and anti-fraud: **+5 p.p.** in credit card payments, **R$ 1.2 million** less in chargebacks and receivables reconciliation from **50% to 84%**.',
          'In-house credit engine: **+30%** in B2B sales.',
          'Abandoned cart recovery via WhatsApp: **+5 p.p.** conversion and **+400%** revenue.',
          'Reviews with photos, videos and AI-generated summaries: **+316%** reviews per month.',
        ],
      },
      {
        company: 'Mais TODOS (Cartão de TODOS Group)',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brazil',
        role: 'Product Manager → Director of Products',
        text: 'I took one of the group’s startups from 0 to 1: I set up its products, delivery pipeline and product team, which grew to 25 people.',
        wins: [
          'Revenue from **zero to 7 digits in 2 years**.',
          'Cartão de TODOS SuperApp, led from **zero to 4 million users**, integrated with clinics, with **500k+** appointments booked per month.',
          'The whole payments ecosystem: a PCI-DSS certified gateway, a recurring billing engine processing **10 digits a year** and closed-loop cashback with private label and POS.',
          'B2C credit engine for medical and dental procedures (**~R$ 10 million a year**) and personal and business banking via BaaS.',
        ],
      },
      {
        company: 'Genialsoft',
        period: '2014 – 2018',
        place: 'Belo Horizonte, Brazil',
        role: 'Technology Project Manager',
        text: 'I ran software projects for industry, food, gas, security and healthcare, for clients such as PifPaf, Promed and Gasox.',
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    visit: 'Open',
    items: [
      {
        key: 'compras',
        title: 'Purchasing and Pricing Intelligence',
        text: 'A platform that forecasts demand, suggests the ideal order and compares prices with competitors. Connects to any ERP.',
      },
      {
        key: 'danfe',
        title: 'NF-e XML to PDF',
        text: 'A free tool and API that turn Brazilian invoice XML into a DANFE PDF with a public link. Live in under 24 hours.',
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
    title: 'Education',
    items: [
      { course: 'Postgraduate in Artificial and Computational Intelligence', school: 'UFV', year: 'in progress' },
      { course: 'MBA in Artificial Intelligence, Data Science and Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Information Systems', school: 'UFVJM', year: '2011' },
    ],
    certsLabel: 'Certifications',
    certs: 'PMP, CAPM, SAFe 6 Agilist, CSPO, PSM I, Flight Levels and ISO 27001.',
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
  contact: { title: 'Contact', text: 'To talk about product, AI or new opportunities.' },
};

const es: HomeContent = {
  role: 'AI Product Lead y Group Product Manager',
  lead: 'Hace 14 años construyo productos digitales en SaaS conversacional, fintech y retail. Hoy lidero WOZ, el motor de agentes de IA de Octadesk.',
  linkedin: 'LinkedIn',
  nav: { journey: 'Trayectoria', cases: 'Cases', blog: 'Blog', cv: 'CV', contact: 'Contacto' },
  journey: {
    title: 'Trayectoria',
    items: [
      {
        company: 'Octadesk (LWSA)',
        period: '2026 – hoy',
        place: 'São Paulo, híbrido',
        role: 'Product Lead',
        text: 'SaaS conversacional y BSP oficial de Meta. Lidero el dominio Cross: WOZ, el motor de agentes de IA, integraciones y automatizaciones, nuevos canales y datos.',
        wins: [
          'WOZ 4, la nueva generación del motor de agentes de IA, con prompt único, tool calling nativo y memoria de sesión: **+30 p.p.** en la resolución de conversaciones y **−30%** en el costo mensual del producto.',
          'Asistente de IA que crea y optimiza agentes con integraciones HTTP, con BYOK, multi-LLM y enrutamiento de modelos por complejidad.',
          'WhatsApp Payments, API de orquestación de conversaciones con Meta Business Agent y nuevos canales (RCS y Telegram).',
          'CDP interno de la compañía, con motor de score y segmentación.',
        ],
      },
      {
        company: 'Loja do Mecânico',
        period: '2023 – 2025',
        place: 'Barueri, Brasil',
        role: 'Product Manager → Group Product Manager',
        text: 'Lideré la estrategia de canales digitales (sitio, app, tiendas, PDV y televentas) del mayor e-commerce de máquinas y herramientas de Brasil, con un equipo de 14 personas.',
        wins: [
          'Ficha técnica propia hecha con IA: **R$ 900 mil por año** menos en una solución de terceros y **28%** menos tiempo de registro de productos.',
          'Pagos y antifraude: **+5 p.p.** en tarjeta de crédito, **R$ 1,2 millones** menos en contracargos y conciliación de cobros de **50% a 84%**.',
          'Motor de crédito propio: **+30%** en las ventas B2B.',
          'Carrito abandonado vía WhatsApp: **+5 p.p.** de conversión y **+400%** de ingresos.',
          'Reseñas con fotos, videos y resúmenes generados por IA: **+316%** de reseñas por mes.',
        ],
      },
      {
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brasil',
        role: 'Product Manager → Director de Productos',
        text: 'Hice el 0 a 1 de una startup del grupo: estructuré los productos, el flujo de entrega y el área de producto, que llegó a 25 personas.',
        wins: [
          'Facturación de **cero a 7 dígitos en 2 años**.',
          'SuperApp Cartão de TODOS, liderado de **cero a 4 millones de usuarios**, integrado a las clínicas, con **500 mil+** consultas agendadas por mes.',
          'Todo el ecosistema de pagos: gateway con certificación PCI-DSS, motor de recurrencia que transacciona **10 dígitos por año** y cashback closed loop con private label y POS.',
          'Motor de crédito B2C para procedimientos médicos y odontológicos (**~R$ 10 millones por año**) y bancos para personas y empresas vía BaaS.',
        ],
      },
      {
        company: 'Genialsoft',
        period: '2014 – 2018',
        place: 'Belo Horizonte, Brasil',
        role: 'Gerente de Proyectos de Tecnología',
        text: 'Conduje proyectos de software para industria, alimentos, gas, seguridad y salud, con clientes como PifPaf, Promed y Gasox.',
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    visit: 'Abrir',
    items: [
      {
        key: 'compras',
        title: 'Inteligencia de Compras y Precios',
        text: 'Plataforma que prevé la demanda, sugiere el pedido ideal y compara precios con la competencia. Se conecta a cualquier ERP.',
      },
      {
        key: 'danfe',
        title: 'XML de NF-e a PDF',
        text: 'Herramienta y API gratuitas que convierten el XML de la factura brasileña en PDF del DANFE con enlace público. En línea en menos de 24 horas.',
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
    title: 'Formación',
    items: [
      { course: 'Posgrado en Inteligencia Artificial y Computacional', school: 'UFV', year: 'en curso' },
      { course: 'MBA en Inteligencia Artificial, Data Science y Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Sistemas de Información', school: 'UFVJM', year: '2011' },
    ],
    certsLabel: 'Certificaciones',
    certs: 'PMP, CAPM, SAFe 6 Agilist, CSPO, PSM I, Flight Levels e ISO 27001.',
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
  contact: { title: 'Contacto', text: 'Para conversar sobre producto, IA o nuevas oportunidades.' },
};

export const home: Record<Lang, HomeContent> = { pt, en, es };
