// Textos da página inicial: uma passagem por empresa, com um marco e um indicador.
// O detalhe completo de cada cargo continua em pt.ts, en.ts e es.ts (usado no currículo /cv/ e no PDF).
import type { Lang } from './shared';

export type Passage = {
  company: string;
  period: string;
  place: string;
  role: string;
  text: string;
  /** O principal marco da passagem, com o indicador em destaque. */
  mark?: { value: string; text: string };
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
        text: 'Lidero o domínio Cross: o WOZ, motor de agentes de IA da Octadesk, e as frentes de integrações, automações, novos canais e dados.',
        mark: {
          value: '+30 p.p.',
          text: 'na resolução de conversas com o WOZ 4, a nova geração do motor, que também reduziu o custo mensal do produto em 30%.',
        },
      },
      {
        company: 'Loja do Mecânico',
        period: '2023 – 2025',
        place: 'Barueri – SP',
        role: 'Product Manager → Group Product Manager',
        text: 'Entrei pelos produtos financeiros e passei a liderar a estratégia dos canais digitais do maior e-commerce de máquinas e ferramentas do Brasil, com um time de 14 pessoas.',
        mark: {
          value: 'R$ 900 mil',
          text: 'a menos por ano ao trocar uma solução terceira por uma ficha técnica própria feita com IA.',
        },
      },
      {
        company: 'Cartão de TODOS e Mais TODOS',
        period: '2019 – 2023',
        place: 'Ribeirão Preto – SP',
        role: 'Product Manager → Diretor de Produtos',
        text: 'Comecei como Product Manager, montei o time de produto da Mais TODOS e cheguei a diretor, com 25 pessoas e toda a linha digital do grupo: app, pagamentos, crédito e bancos PF e PJ.',
        mark: { value: '5M+', text: 'usuários no SuperApp Cartão de TODOS, que criamos do zero.' },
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
        text: 'I lead the Cross domain: WOZ, the AI agent engine at Octadesk, plus integrations, automations, new channels and data.',
        mark: {
          value: '+30 p.p.',
          text: 'in conversation resolution with WOZ 4, the new generation of the engine, which also cut the product’s monthly cost by 30%.',
        },
      },
      {
        company: 'Loja do Mecânico',
        period: '2023 – 2025',
        place: 'Barueri, Brazil',
        role: 'Product Manager → Group Product Manager',
        text: 'I started with financial products and went on to lead digital channel strategy for Brazil’s largest machinery and tools e-commerce, with a team of 14.',
        mark: {
          value: 'R$ 900k',
          text: 'saved per year by replacing a third-party tool with our own AI-built product data sheet.',
        },
      },
      {
        company: 'Cartão de TODOS and Mais TODOS',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brazil',
        role: 'Product Manager → Director of Products',
        text: 'I started as a Product Manager, built the product team at Mais TODOS and became director, with 25 people and the group’s whole digital line: app, payments, credit and personal and business banking.',
        mark: { value: '5M+', text: 'users on the Cartão de TODOS SuperApp, which we built from scratch.' },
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
        text: 'Lidero el dominio Cross: WOZ, el motor de agentes de IA de Octadesk, y los frentes de integraciones, automatizaciones, nuevos canales y datos.',
        mark: {
          value: '+30 p.p.',
          text: 'en la resolución de conversaciones con WOZ 4, la nueva generación del motor, que además redujo el costo mensual del producto en un 30%.',
        },
      },
      {
        company: 'Loja do Mecânico',
        period: '2023 – 2025',
        place: 'Barueri, Brasil',
        role: 'Product Manager → Group Product Manager',
        text: 'Entré por los productos financieros y pasé a liderar la estrategia de canales digitales del mayor e-commerce de máquinas y herramientas de Brasil, con un equipo de 14 personas.',
        mark: {
          value: 'R$ 900 mil',
          text: 'menos por año al reemplazar una solución de terceros por una ficha técnica propia hecha con IA.',
        },
      },
      {
        company: 'Cartão de TODOS y Mais TODOS',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brasil',
        role: 'Product Manager → Director de Productos',
        text: 'Empecé como Product Manager, armé el equipo de producto de Mais TODOS y llegué a director, con 25 personas y toda la línea digital del grupo: app, pagos, crédito y bancos para personas y empresas.',
        mark: { value: '5M+', text: 'usuarios en el SuperApp Cartão de TODOS, que creamos desde cero.' },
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
