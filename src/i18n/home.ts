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
  /** Evolução de cargos dentro da empresa, do primeiro ao último. */
  steps?: {
    /** Vazio quando a data exata do cargo não foi informada. */
    period?: string;
    role: string;
    text: string;
    wins: string[];
    /** Texto curto do degrau na escada de cargos. */
    climb: { role: string; when?: string; scope: string };
  }[];
};

export type HomeCase = { key: 'cotacao' | 'voos' | 'danfe' | 'retiro'; title: string; text: string; link?: string };

export type HomeContent = {
  role: string;
  pitch: string;
  cta: { talk: string; linkedin: string; resume: string };
  nav: { journey: string; cases: string; blog: string; cv: string; contact: string };
  /** O que ele faz, em quatro frases, sem números (os números ficam na trajetória). */
  value: { title: string; items: { title: string; text: string }[] };
  journey: { title: string; intro: string; winsLabel: string; climbLabel: string; items: Passage[] };
  cases: { title: string; intro: string; visit: string; items: HomeCase[] };
  education: {
    title: string;
    items: { course: string; school: string; year: string }[];
    certsTitle: string;
  };
  /** Depoimentos completos, na ordem em que aparecem (o texto vem de pt.ts, en.ts e es.ts). */
  quotes: { title: string; intro: string; keys: ('nayara' | 'marilia' | 'vinicius' | 'fernanda')[] };
  posts: { title: string; all: string };
  contact: { title: string; text: string };
};

const pt: HomeContent = {
  role: 'AI Product Lead | Head de Produto',
  pitch:
    'Sou AI Product Lead e Head de Produto, com mais de 10 anos de experiência em SaaS conversacional, fintech, saúde e e-commerce de alto volume. Hoje lidero o **domínio Cross** da Octadesk (LWSA): **agentes de IA**, **integrações e automações**, a parceria com a **Meta** e os **novos canais**. Já liderei times de produto de até **25 pessoas** e entrego resultado medido em conversão, receita e custo.',
  cta: { talk: 'Vamos conversar', linkedin: 'LinkedIn', resume: 'Ver currículo completo' },
  nav: { journey: 'Trajetória', cases: 'Cases', blog: 'Blog', cv: 'Currículo', contact: 'Contato' },
  value: {
    title: 'O que eu faço',
    items: [
      {
        title: 'Agentes de IA que funcionam em produção',
        text: 'Da estratégia de IA generativa à operação: orquestração de multiagentes com LLMs, RAG e tool calling, integrações por APIs, webhooks e MCP (Client e Server) e automação de processos com workflows agênticos no-code/low-code. Tudo com guardrails, avaliação de qualidade (evals), observabilidade e custo de inferência sob controle.',
      },
      {
        title: 'Produto do zero à escala',
        text: 'Estratégia, product discovery, roadmap e go-to-market no mesmo ciclo, com OKRs, testes A/B e decisões apoiadas em dados.',
      },
      {
        title: 'Crescimento em pagamentos, crédito e e-commerce',
        text: 'Checkout, gateway, antifraude, crédito, CRM e WhatsApp como alavancas de conversão em operações B2B, B2C e B2B2C de alto volume.',
      },
      {
        title: 'Times de produto que entregam',
        text: 'Contratação e desenvolvimento de PMs, POs e designers, governança leve e alinhamento entre engenharia, negócio e C-Level.',
      },
    ],
  },
  journey: {
    title: 'Trajetória',
    intro: 'O que construí, liderei e coloquei no ar em cada empresa.',
    winsLabel: 'Principais entregas',
    climbLabel: 'Evolução de cargos',
    items: [
      {
        company: 'Octadesk (LWSA)',
        initials: 'OC',
        tone: 'blue',
        period: '2026 – hoje',
        place: 'São Paulo, híbrido',
        role: 'AI Domain Product Lead, domínio Cross',
        text: 'SaaS B2B de atendimento conversacional e BSP oficial da Meta. Entrei à frente de uma squad e, em oito meses, assumi o domínio Cross inteiro, com interface direta com o C-Level.',
        steps: [
          {
            period: 'Jan/2026 – Ago/2026',
            role: 'AI Product Lead',
            climb: { role: 'AI Product Lead', when: 'Jan – Ago 2026', scope: 'Squad de IA, integrações e automações' },
            text: 'Liderei a squad de Inteligência Artificial, Integrações e Automações, responsável pelo WOZ, motor de agentes de IA generativa da Octadesk.',
            wins: [
              '**WOZ 4:** concebi a nova geração do motor, com arquitetura de prompt único, tool calling nativo (function calling), RAG com embeddings e banco vetorial, engenharia de contexto, guardrails e memória de sessão: **+30 p.p.** na taxa de resolução e **−35%** no custo mensal do produto.',
              '**Integrações e automações:** evoluí as tarefas automatizadas, em que o agente coleta dados na conversa e consulta sistemas externos via API.',
              '**Dados:** liderei a construção do CDP (Customer Data Platform) interno, com motor de score e segmentação de clientes.',
            ],
          },
          {
            period: 'Set/2026 – hoje',
            role: 'AI Domain Product Lead',
            climb: { role: 'AI Domain Product Lead', when: 'Set 2026 – hoje', scope: 'Domínio Cross: IA, integrações e automações, Meta e canais' },
            text: 'Hoje lidero todo o domínio Cross, que reúne quatro pods: **IA**, **Integrações e Automações**, **Meta** e **Canais**. Respondo por visão, estratégia de produto, roadmap e go-to-market dos quatro.',
            wins: [
              '**IA, plataforma de agentes:** assistente conversacional que cria, otimiza e testa multiagentes, com multi-LLM, roteamento de modelos por complexidade e governança de IA com métricas de qualidade, observabilidade e LGPD.',
              '**IA, análise de conversas:** desenvolvi a funcionalidade que minera todas as conversas, agrupa por tema (clusterização), classifica em categorias e subcategorias e destaca as que precisam de atenção. No encerramento ou no transbordo, a IA gera um resumo com motivo do contato, sentimento do cliente e próximos passos. Esse resumo vira memória: na interação seguinte, o agente já conhece o último contato e continua de onde parou.',
              '**Integrações e automações:** agentes conectados a sistemas externos por integrações HTTPS e MCP (Client e Server), com follow-up automático.',
              '**Meta:** lidero a parceria como BSP oficial do WhatsApp Business Platform e os projetos dos programas de incentivo: Meta Business Agent, API de orquestração de conversas e WhatsApp Payments (pagamento dentro da conversa).',
              '**Canais:** lancei RCS e Telegram na plataforma omnichannel, com disparo e atendimento conversacional.',
            ],
          },
        ],
      },
      {
        company: 'Loja do Mecânico',
        initials: 'LM',
        tone: 'orange',
        period: '2023 – 2025',
        place: 'Barueri – SP',
        role: 'Head de Produto (Group Product Manager)',
        text: 'Entrei como Product Manager de produtos financeiros e, em cinco meses, cheguei a Head de Produto do maior e-commerce de máquinas e ferramentas do Brasil.',
        steps: [
          {
            period: 'Out/2023 – Mar/2024',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2023 – 2024', scope: 'Produtos financeiros' },
            text: 'Assumi os produtos financeiros. Consolidei a área, unindo pagamentos, processos e equipes, e cuidei do backlog e do roadmap do ERP B2B.',
            wins: [
              '**Antifraude e conciliação:** reduzi em **52%** o chargeback aprovado pela mesa manual e elevei a conciliação de recebíveis de **50% para 84%**.',
            ],
          },
          {
            period: 'Mar/2024 – Out/2025',
            role: 'Head de Produto (Group Product Manager)',
            climb: { role: 'Head de Produto', when: '2024 – 2025', scope: 'Canais digitais, 14 pessoas' },
            text: 'Respondi pela estratégia de produto dos canais digitais e omnichannel (e-commerce, app, lojas físicas, PDV e televendas). Liderei 14 pessoas entre PMs, POs e UX/UI Designers, com roadmap guiado por OKRs e gestão de CAPEX e OPEX.',
            wins: [
              '**IA conversacional:** lancei assistente com PLN (NLP) e IA generativa na página de produto: **+5 p.p.** de conversão para o carrinho.',
              '**Catálogo com IA:** criei a ficha técnica que classifica produtos, extrai e padroniza dados: **R$ 900 mil por ano** de economia com solução terceira e **28%** menos tempo de cadastro.',
              '**Pagamentos:** refatorei o fluxo de pagamentos do e-commerce: **+5 p.p.** em cartão de crédito e **R$ 1,2 milhão** a menos em chargeback.',
              '**Crédito B2B:** desenvolvi motor de crédito próprio que aumentou as vendas B2B em **30%**.',
              '**CRM no WhatsApp:** implementei a recuperação de carrinhos abandonados, com **+400%** de receita.',
              '**Martech:** unifiquei os dados cross-channel da companhia, com **−10%** nos custos de marketing.',
              '**Avaliações com IA:** lancei reviews com fotos, vídeos e resumos gerados por IA: **+316%** de avaliações por mês.',
            ],
          },
        ],
      },
      {
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        initials: 'MT',
        tone: 'green',
        period: '2019 – 2023',
        place: 'Ribeirão Preto – SP',
        role: 'CPO (Diretor de Produtos)',
        text: 'Entrei no grupo como Product Manager e, em menos de dois anos, cheguei a CPO da Mais TODOS, a startup de tecnologia do Cartão de TODOS. No caminho, fiz o 0 a 1 do negócio e montei a área de produto.',
        steps: [
          {
            period: 'Fev/2019 – Set/2019',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2019', scope: 'Visão e discovery' },
            text: 'Comecei no Cartão de TODOS. Defini a visão de produto, priorizei o backlog e conduzi product discovery e lean inception, alinhando negócio e times ágeis.',
            wins: [],
          },
          {
            period: 'Set/2019 – Nov/2020',
            role: 'Head de Produto (Group Product Manager)',
            climb: { role: 'Head de Produto', when: '2019 – 2020', scope: '0 a 1 da startup' },
            text: 'Assumi o 0 a 1 da startup. Contratei o time de produto, estruturei discovery e delivery e implantei métricas como CSAT e NPS.',
            wins: [
              '**Crescimento:** lancei os primeiros produtos, base para a startup ir de **zero a 7 dígitos de faturamento em 2 anos**.',
            ],
          },
          {
            period: 'Nov/2020 – Mai/2023',
            role: 'CPO (Diretor de Produtos)',
            climb: { role: 'CPO', when: '2020 – 2023', scope: 'Todo o portfólio, 25 pessoas' },
            text: 'Respondi por toda a linha de produtos digitais do grupo e levei a área a 25 pessoas (PMs, POs, QA, UX, UI, UX Writing e UX Research).',
            wins: [
              '**SuperApp:** criei a wallet B2C Cartão de TODOS, do **zero a 5 milhões de usuários**, integrada ao ERP de saúde, com **500 mil+** consultas agendadas por mês e resultados de exames no app.',
              '**Pagamentos:** desenvolvi todo o ecossistema: gateway com certificação PCI-DSS, motor de recorrência que transaciona **10 dígitos por ano** e cashback closed loop com private label, POS e parceiros como Raia Drogasil, Ultragaz e TIM.',
              '**Crédito e banking:** desenvolvi motor de crédito B2C para procedimentos médicos e odontológicos (**~R$ 10 milhões por ano**) e contas digitais PF e PJ via BaaS (Banking as a Service).',
            ],
          },
        ],
      },
      {
        company: 'Genialsoft',
        initials: 'GS',
        tone: 'violet',
        period: '2014 – 2018',
        place: 'Belo Horizonte – MG',
        role: 'Gerente de Projetos de Tecnologia',
        text: 'Entrei como Analista de Requisitos, passei a Analista de Sistemas e cheguei a Gerente de Projetos, sempre em software para os segmentos industrial, alimentos, gás, segurança e saúde, com clientes como PifPaf, Promed e Gasox.',
        steps: [
          {
            period: 'Abr/2014 – Dez/2014',
            role: 'Analista de Requisitos',
            climb: { role: 'Analista de Requisitos', when: '2014', scope: 'Escopo com o cliente' },
            text: 'Levantei as necessidades dos clientes e transformei em requisitos e escopo para o time de desenvolvimento.',
            wins: [],
          },
          {
            period: 'Jan/2015 – Dez/2015',
            role: 'Analista de Sistemas',
            climb: { role: 'Analista de Sistemas', when: '2015', scope: 'Fluxos e módulos' },
            text: 'Analisei e otimizei fluxos, desenhei os módulos sob medida de cada cliente e acompanhei testes e homologação.',
            wins: [],
          },
          {
            period: 'Jan/2016 – Dez/2018',
            role: 'Gerente de Projetos',
            climb: { role: 'Gerente de Projetos', when: '2016 – 2018', scope: 'Projetos de ponta a ponta' },
            text: 'Respondi por escopo, cronograma, orçamento, riscos e qualidade dos projetos, com a gestão de stakeholders e do relacionamento com os clientes.',
            wins: [],
          },
        ],
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Projetos próprios com IA: da ideia ao produto no ar em dias.',
    visit: 'Ver projeto',
    items: [
      {
        key: 'cotacao',
        title: 'Agente de cotação e compras para farmácias',
        text: 'Agente de IA que lê a lista de reposição da farmácia, entra nos sistemas de pedido de mais de 20 fornecedores, consulta o preço de cada medicamento, monta um comparativo lado a lado e faz o pedido. Roda toda noite, da cotação à compra.',
      },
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
      { course: 'Pós-graduação em Inteligência Artificial e Computacional', school: 'UFV', year: '2026' },
      { course: 'MBA em Inteligência Artificial, Data Science e Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Graduação em Sistemas de Informação', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certificações',
  },
  quotes: {
    title: 'Recomendações',
    intro: 'Pessoas que trabalharam comigo, nas palavras delas.',
    keys: ['vinicius', 'fernanda', 'nayara'],
  },
  posts: { title: 'Blog', all: 'Ver todos os posts' },
  contact: {
    title: 'Vamos conversar?',
    text: 'Gosto de trocar ideias sobre produto, agentes de IA e projetos digitais. Me chame por onde preferir.',
  },
};

const en: HomeContent = {
  role: 'AI Product Lead | Head of Product',
  pitch:
    'I am an AI Product Lead and Head of Product with more than 10 years of experience in conversational SaaS, fintech, healthcare and high-volume e-commerce. Today I lead the **Cross domain** at Octadesk (LWSA): **AI agents**, **integrations and automation**, the **Meta** partnership and **new channels**. I have led product teams of up to **25 people** and deliver results measured in conversion, revenue and cost.',
  cta: { talk: 'Let’s talk', linkedin: 'LinkedIn', resume: 'View full resume' },
  nav: { journey: 'Experience', cases: 'Cases', blog: 'Blog', cv: 'Resume', contact: 'Contact' },
  value: {
    title: 'What I do',
    items: [
      {
        title: 'AI agents that work in production',
        text: 'From generative AI strategy to operations: multi-agent orchestration with LLMs, RAG and tool calling, integrations through APIs, webhooks and MCP (Client and Server) and process automation with no-code/low-code agentic workflows. All with guardrails, evals, observability and inference cost under control.',
      },
      {
        title: 'Products from zero to scale',
        text: 'Product strategy, product discovery, roadmap and go-to-market in a single cycle, with OKRs, A/B testing and data-informed decisions.',
      },
      {
        title: 'Growth in payments, credit and e-commerce',
        text: 'Checkout, payment gateway, fraud prevention, credit, CRM and WhatsApp as conversion levers in high-volume B2B, B2C and B2B2C operations.',
      },
      {
        title: 'Product teams that deliver',
        text: 'Hiring and developing PMs, POs and designers, lightweight governance and alignment across engineering, business and the C-level.',
      },
    ],
  },
  journey: {
    title: 'Experience',
    intro: 'What I built, led and shipped at each company.',
    winsLabel: 'Key results',
    climbLabel: 'Career progression',
    items: [
      {
        company: 'Octadesk (LWSA)',
        initials: 'OC',
        tone: 'blue',
        period: '2026 – now',
        place: 'São Paulo, hybrid',
        role: 'AI Domain Product Lead, Cross domain',
        text: 'B2B conversational customer service SaaS and official Meta BSP. I joined leading one squad and, eight months later, took over the entire Cross domain, with direct access to the C-level.',
        steps: [
          {
            period: 'Jan 2026 – Aug 2026',
            role: 'AI Product Lead',
            climb: { role: 'AI Product Lead', when: 'Jan – Aug 2026', scope: 'AI, integrations and automation squad' },
            text: 'I led the Artificial Intelligence, Integrations and Automation squad, responsible for WOZ, Octadesk’s generative AI agent engine.',
            wins: [
              '**WOZ 4:** I designed the new generation of the engine, with a single-prompt architecture, native tool calling (function calling), RAG with embeddings and a vector database, context engineering, guardrails and session memory: **+30 p.p.** in resolution rate and **−35%** in the product’s monthly cost.',
              '**Integrations and automation:** I evolved the automated tasks, in which the agent collects data in the conversation and queries external systems through APIs.',
              '**Data:** I led the build of the internal CDP (Customer Data Platform), with a scoring and customer segmentation engine.',
            ],
          },
          {
            period: 'Sep 2026 – now',
            role: 'AI Domain Product Lead',
            climb: { role: 'AI Domain Product Lead', when: 'Sep 2026 – now', scope: 'Cross domain: AI, integrations and automation, Meta and channels' },
            text: 'Today I lead the entire Cross domain, which brings together four pods: **AI**, **Integrations and Automation**, **Meta** and **Channels**. I own vision, product strategy, roadmap and go-to-market for all four.',
            wins: [
              '**AI, agent platform:** a conversational assistant that builds, optimizes and tests multi-agents, with multi-LLM, model routing by complexity and AI governance with quality metrics, observability and LGPD compliance.',
              '**AI, conversation analytics:** I developed the feature that mines every conversation, groups them by topic (clustering), classifies them into categories and subcategories and flags the ones that need attention. At closing or handoff, AI generates a summary with contact reason, customer sentiment and next steps. That summary becomes memory: in the next interaction, the agent already knows the last contact and picks up where it left off.',
              '**Integrations and automation:** agents connected to external systems through HTTPS integrations and MCP (Client and Server), with automatic follow-up.',
              '**Meta:** I lead the partnership as an official WhatsApp Business Platform BSP and the projects under its incentive programs: Meta Business Agent, the conversation orchestration API and WhatsApp Payments (in-chat payments).',
              '**Channels:** I launched RCS and Telegram on the omnichannel platform, for outbound and conversational messaging.',
            ],
          },
        ],
      },
      {
        company: 'Loja do Mecânico',
        initials: 'LM',
        tone: 'orange',
        period: '2023 – 2025',
        place: 'Barueri, Brazil',
        role: 'Head of Product (Group Product Manager)',
        text: 'I joined as Product Manager for financial products and, within five months, became Head of Product at Brazil’s largest machinery and tools e-commerce.',
        steps: [
          {
            period: 'Oct 2023 – Mar 2024',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2023 – 2024', scope: 'Financial products' },
            text: 'I took on financial products. I consolidated the area, bringing together payments, processes and teams, and managed the backlog and roadmap of the B2B ERP.',
            wins: [
              '**Fraud prevention and reconciliation:** I cut chargebacks approved by manual review by **52%** and raised receivables reconciliation from **50% to 84%**.',
            ],
          },
          {
            period: 'Mar 2024 – Oct 2025',
            role: 'Head of Product (Group Product Manager)',
            climb: { role: 'Head of Product', when: '2024 – 2025', scope: 'Digital channels, 14 people' },
            text: 'I owned product strategy for the digital and omnichannel channels (e-commerce, app, stores, POS and telesales). I led 14 people across PMs, POs and UX/UI designers, with an OKR-driven roadmap and CAPEX and OPEX management.',
            wins: [
              '**Conversational AI:** I launched an NLP and generative AI assistant on product pages: **+5 p.p.** conversion to cart.',
              '**AI catalog:** I built the product data sheet that classifies products and extracts and standardizes data: **R$ 900k per year** saved on a third-party tool and **28%** less time to register products.',
              '**Payments:** I refactored the e-commerce payment flow: **+5 p.p.** in credit card payments and **R$ 1.2 million** less in chargebacks.',
              '**B2B credit:** I developed an in-house credit engine that grew B2B sales by **30%**.',
              '**CRM on WhatsApp:** I implemented abandoned cart recovery, with **+400%** revenue.',
              '**Martech:** I unified the company’s cross-channel data, cutting marketing costs by **10%**.',
              '**AI-powered reviews:** I launched reviews with photos, videos and AI-generated summaries: **+316%** reviews per month.',
            ],
          },
        ],
      },
      {
        company: 'Mais TODOS (Cartão de TODOS Group)',
        initials: 'MT',
        tone: 'green',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brazil',
        role: 'CPO (Director of Products)',
        text: 'I joined the group as a Product Manager and, in less than two years, became CPO of Mais TODOS, the technology startup of Cartão de TODOS. Along the way, I took the business from 0 to 1 and built the product organization.',
        steps: [
          {
            period: 'Feb 2019 – Sep 2019',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2019', scope: 'Vision and discovery' },
            text: 'I started at Cartão de TODOS. I defined the product vision, prioritized the backlog and ran product discovery and lean inception, aligning business and agile teams.',
            wins: [],
          },
          {
            period: 'Sep 2019 – Nov 2020',
            role: 'Head of Product (Group Product Manager)',
            climb: { role: 'Head of Product', when: '2019 – 2020', scope: 'Startup from 0 to 1' },
            text: 'I took on the startup’s 0 to 1. I hired the product team, set up discovery and delivery and implemented metrics such as CSAT and NPS.',
            wins: [
              '**Growth:** I launched the first products, the foundation for the startup to go from **zero to 7-digit revenue in 2 years**.',
            ],
          },
          {
            period: 'Nov 2020 – May 2023',
            role: 'CPO (Director of Products)',
            climb: { role: 'CPO', when: '2020 – 2023', scope: 'Entire portfolio, 25 people' },
            text: 'I owned the group’s entire digital product line and grew the team to 25 people (PMs, POs, QA, UX, UI, UX writing and UX research).',
            wins: [
              '**SuperApp:** I created the Cartão de TODOS B2C wallet, from **zero to 5 million users**, integrated with the healthcare ERP, with **500k+** appointments booked per month and test results in the app.',
              '**Payments:** I developed the whole ecosystem: a PCI-DSS certified gateway, a recurring payments engine processing **10 digits a year** and closed-loop cashback with private label, POS and partners such as Raia Drogasil, Ultragaz and TIM.',
              '**Credit and banking:** I developed a B2C credit engine for medical and dental procedures (**~R$ 10 million a year**) and personal and business digital accounts via BaaS (Banking as a Service).',
            ],
          },
        ],
      },
      {
        company: 'Genialsoft',
        initials: 'GS',
        tone: 'violet',
        period: '2014 – 2018',
        place: 'Belo Horizonte, Brazil',
        role: 'Technology Project Manager',
        text: 'I joined as a Requirements Analyst, became a Systems Analyst and then a Project Manager, always in software for the industrial, food, gas, security and healthcare segments, with clients such as PifPaf, Promed and Gasox.',
        steps: [
          {
            period: 'Apr 2014 – Dec 2014',
            role: 'Requirements Analyst',
            climb: { role: 'Require\u00adments Analyst', when: '2014', scope: 'Scope with the client' },
            text: 'I gathered client needs and turned them into requirements and scope for the development team.',
            wins: [],
          },
          {
            period: 'Jan 2015 – Dec 2015',
            role: 'Systems Analyst',
            climb: { role: 'Systems Analyst', when: '2015', scope: 'Workflows and modules' },
            text: 'I analyzed and optimized workflows, designed custom modules for each client and followed testing and acceptance.',
            wins: [],
          },
          {
            period: 'Jan 2016 – Dec 2018',
            role: 'Project Manager',
            climb: { role: 'Project Manager', when: '2016 – 2018', scope: 'End-to-end projects' },
            text: 'I owned project scope, schedule, budget, risk and quality, along with stakeholder management and client relationships.',
            wins: [],
          },
        ],
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Side projects with AI: from idea to live product in days.',
    visit: 'See project',
    items: [
      {
        key: 'cotacao',
        title: 'Quoting and purchasing agent for pharmacies',
        text: 'An AI agent that reads the pharmacy’s restock list, logs into the ordering systems of more than 20 suppliers, checks the price of each medicine, builds a side-by-side comparison and places the order. It runs every night, from quote to purchase.',
      },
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
      { course: 'Postgraduate in Artificial and Computational Intelligence', school: 'UFV', year: '2026' },
      { course: 'MBA in Artificial Intelligence, Data Science and Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Bachelor’s in Information Systems', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certifications',
  },
  quotes: {
    title: 'Recommendations',
    intro: 'People who worked with me, in their own words.',
    keys: ['vinicius', 'fernanda', 'nayara'],
  },
  posts: { title: 'Blog', all: 'See all posts' },
  contact: {
    title: 'Let’s talk',
    text: 'I enjoy exchanging ideas about product, AI agents and digital projects. Reach me wherever you prefer.',
  },
};

const es: HomeContent = {
  role: 'AI Product Lead | Head de Producto',
  pitch:
    'Soy AI Product Lead y Head de Producto, con más de 10 años de experiencia en SaaS conversacional, fintech, salud y e-commerce de alto volumen. Hoy lidero el **dominio Cross** de Octadesk (LWSA): **agentes de IA**, **integraciones y automatizaciones**, la alianza con **Meta** y los **nuevos canales**. He liderado equipos de producto de hasta **25 personas** y entrego resultados medidos en conversión, ingresos y costo.',
  cta: { talk: 'Conversemos', linkedin: 'LinkedIn', resume: 'Ver CV completo' },
  nav: { journey: 'Trayectoria', cases: 'Cases', blog: 'Blog', cv: 'CV', contact: 'Contacto' },
  value: {
    title: 'Lo que hago',
    items: [
      {
        title: 'Agentes de IA que funcionan en producción',
        text: 'De la estrategia de IA generativa a la operación: orquestación de multiagentes con LLMs, RAG y tool calling, integraciones por APIs, webhooks y MCP (Client y Server) y automatización de procesos con workflows agénticos no-code/low-code. Todo con guardrails, evaluación de calidad (evals), observabilidad y costo de inferencia bajo control.',
      },
      {
        title: 'Producto de cero a escala',
        text: 'Estrategia, product discovery, roadmap y go-to-market en un mismo ciclo, con OKRs, pruebas A/B y decisiones apoyadas en datos.',
      },
      {
        title: 'Crecimiento en pagos, crédito y e-commerce',
        text: 'Checkout, gateway, antifraude, crédito, CRM y WhatsApp como palancas de conversión en operaciones B2B, B2C y B2B2C de alto volumen.',
      },
      {
        title: 'Equipos de producto que entregan',
        text: 'Contratación y desarrollo de PMs, POs y diseñadores, gobernanza ligera y alineación entre ingeniería, negocio y C-Level.',
      },
    ],
  },
  journey: {
    title: 'Trayectoria',
    intro: 'Lo que construí, lideré y puse en producción en cada empresa.',
    winsLabel: 'Principales entregas',
    climbLabel: 'Evolución de cargos',
    items: [
      {
        company: 'Octadesk (LWSA)',
        initials: 'OC',
        tone: 'blue',
        period: '2026 – hoy',
        place: 'São Paulo, híbrido',
        role: 'AI Domain Product Lead, dominio Cross',
        text: 'SaaS B2B de atención conversacional y BSP oficial de Meta. Entré al frente de un squad y, en ocho meses, asumí el dominio Cross completo, con interlocución directa con el C-Level.',
        steps: [
          {
            period: 'Ene/2026 – Ago/2026',
            role: 'AI Product Lead',
            climb: { role: 'AI Product Lead', when: 'Ene – Ago 2026', scope: 'Squad de IA, integraciones y automatizaciones' },
            text: 'Lideré el squad de Inteligencia Artificial, Integraciones y Automatizaciones, responsable de WOZ, el motor de agentes de IA generativa de Octadesk.',
            wins: [
              '**WOZ 4:** diseñé la nueva generación del motor, con arquitectura de prompt único, tool calling nativo (function calling), RAG con embeddings y base de datos vectorial, ingeniería de contexto, guardrails y memoria de sesión: **+30 p.p.** en la tasa de resolución y **−35%** en el costo mensual del producto.',
              '**Integraciones y automatizaciones:** evolucioné las tareas automatizadas, en las que el agente recopila datos en la conversación y consulta sistemas externos vía API.',
              '**Datos:** lideré la construcción del CDP (Customer Data Platform) interno, con motor de score y segmentación de clientes.',
            ],
          },
          {
            period: 'Sep/2026 – hoy',
            role: 'AI Domain Product Lead',
            climb: { role: 'AI Domain Product Lead', when: 'Sep 2026 – hoy', scope: 'Dominio Cross: IA, integraciones y automatizaciones, Meta y canales' },
            text: 'Hoy lidero todo el dominio Cross, que reúne cuatro pods: **IA**, **Integraciones y Automatizaciones**, **Meta** y **Canales**. Respondo por visión, estrategia de producto, roadmap y go-to-market de los cuatro.',
            wins: [
              '**IA, plataforma de agentes:** asistente conversacional que crea, optimiza y prueba multiagentes, con multi-LLM, enrutamiento de modelos por complejidad y gobernanza de IA con métricas de calidad, observabilidad y LGPD.',
              '**IA, análisis de conversaciones:** desarrollé la funcionalidad que mina todas las conversaciones, las agrupa por tema (clusterización), las clasifica en categorías y subcategorías y destaca las que necesitan atención. Al cierre o en la transferencia, la IA genera un resumen con motivo del contacto, sentimiento del cliente y próximos pasos. Ese resumen se convierte en memoria: en la siguiente interacción, el agente ya conoce el último contacto y continúa desde donde quedó.',
              '**Integraciones y automatizaciones:** agentes conectados a sistemas externos por integraciones HTTPS y MCP (Client y Server), con follow-up automático.',
              '**Meta:** lidero la alianza como BSP oficial de WhatsApp Business Platform y los proyectos de los programas de incentivos: Meta Business Agent, API de orquestación de conversaciones y WhatsApp Payments (pago dentro de la conversación).',
              '**Canales:** lancé RCS y Telegram en la plataforma omnicanal, con envíos masivos y atención conversacional.',
            ],
          },
        ],
      },
      {
        company: 'Loja do Mecânico',
        initials: 'LM',
        tone: 'orange',
        period: '2023 – 2025',
        place: 'Barueri, Brasil',
        role: 'Head de Producto (Group Product Manager)',
        text: 'Entré como Product Manager de productos financieros y, en cinco meses, llegué a Head de Producto del mayor e-commerce de máquinas y herramientas de Brasil.',
        steps: [
          {
            period: 'Oct/2023 – Mar/2024',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2023 – 2024', scope: 'Productos financieros' },
            text: 'Asumí los productos financieros. Consolidé el área, uniendo pagos, procesos y equipos, y gestioné el backlog y el roadmap del ERP B2B.',
            wins: [
              '**Antifraude y conciliación:** reduje en **52%** los contracargos aprobados por revisión manual y elevé la conciliación de cobros de **50% a 84%**.',
            ],
          },
          {
            period: 'Mar/2024 – Oct/2025',
            role: 'Head de Producto (Group Product Manager)',
            climb: { role: 'Head de Producto', when: '2024 – 2025', scope: 'Canales digitales, 14 personas' },
            text: 'Respondí por la estrategia de producto de los canales digitales y omnicanal (e-commerce, app, tiendas, PDV y televentas). Lideré a 14 personas entre PMs, POs y UX/UI Designers, con roadmap guiado por OKRs y gestión de CAPEX y OPEX.',
            wins: [
              '**IA conversacional:** lancé un asistente con PLN (NLP) e IA generativa en la página de producto: **+5 p.p.** de conversión al carrito.',
              '**Catálogo con IA:** creé la ficha técnica que clasifica productos, extrae y estandariza datos: **R$ 900 mil por año** de ahorro en una solución de terceros y **28%** menos tiempo de registro.',
              '**Pagos:** refactoricé el flujo de pagos del e-commerce: **+5 p.p.** en tarjeta de crédito y **R$ 1,2 millones** menos en contracargos.',
              '**Crédito B2B:** desarrollé un motor de crédito propio que aumentó las ventas B2B en un **30%**.',
              '**CRM en WhatsApp:** implementé la recuperación de carritos abandonados, con **+400%** de ingresos.',
              '**Martech:** unifiqué los datos cross-channel de la compañía, con **−10%** en costos de marketing.',
              '**Reseñas con IA:** lancé reseñas con fotos, videos y resúmenes generados por IA: **+316%** de reseñas por mes.',
            ],
          },
        ],
      },
      {
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        initials: 'MT',
        tone: 'green',
        period: '2019 – 2023',
        place: 'Ribeirão Preto, Brasil',
        role: 'CPO (Director de Productos)',
        text: 'Entré al grupo como Product Manager y, en menos de dos años, llegué a CPO de Mais TODOS, la startup de tecnología de Cartão de TODOS. En el camino, hice el 0 a 1 del negocio y armé el área de producto.',
        steps: [
          {
            period: 'Feb/2019 – Sep/2019',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2019', scope: 'Visión y discovery' },
            text: 'Empecé en Cartão de TODOS. Definí la visión de producto, prioricé el backlog y conduje product discovery y lean inception, alineando negocio y equipos ágiles.',
            wins: [],
          },
          {
            period: 'Sep/2019 – Nov/2020',
            role: 'Head de Producto (Group Product Manager)',
            climb: { role: 'Head de Producto', when: '2019 – 2020', scope: '0 a 1 de la startup' },
            text: 'Asumí el 0 a 1 de la startup. Contraté al equipo de producto, estructuré discovery y delivery e implanté métricas como CSAT y NPS.',
            wins: [
              '**Crecimiento:** lancé los primeros productos, base para que la startup pasara de **cero a 7 dígitos de facturación en 2 años**.',
            ],
          },
          {
            period: 'Nov/2020 – May/2023',
            role: 'CPO (Director de Productos)',
            climb: { role: 'CPO', when: '2020 – 2023', scope: 'Todo el portafolio, 25 personas' },
            text: 'Respondí por toda la línea de productos digitales del grupo y llevé el área a 25 personas (PMs, POs, QA, UX, UI, UX Writing y UX Research).',
            wins: [
              '**SuperApp:** creé la wallet B2C Cartão de TODOS, de **cero a 5 millones de usuarios**, integrada al ERP de salud, con **500 mil+** consultas agendadas por mes y resultados de exámenes en la app.',
              '**Pagos:** desarrollé todo el ecosistema: gateway con certificación PCI-DSS, motor de recurrencia que transacciona **10 dígitos por año** y cashback closed loop con private label, POS y socios como Raia Drogasil, Ultragaz y TIM.',
              '**Crédito y banca:** desarrollé un motor de crédito B2C para procedimientos médicos y odontológicos (**~R$ 10 millones por año**) y cuentas digitales para personas y empresas vía BaaS (Banking as a Service).',
            ],
          },
        ],
      },
      {
        company: 'Genialsoft',
        initials: 'GS',
        tone: 'violet',
        period: '2014 – 2018',
        place: 'Belo Horizonte, Brasil',
        role: 'Gerente de Proyectos de Tecnología',
        text: 'Entré como Analista de Requisitos, pasé a Analista de Sistemas y llegué a Gerente de Proyectos, siempre en software para los segmentos industrial, alimentos, gas, seguridad y salud, con clientes como PifPaf, Promed y Gasox.',
        steps: [
          {
            period: 'Abr/2014 – Dic/2014',
            role: 'Analista de Requisitos',
            climb: { role: 'Analista de Requisitos', when: '2014', scope: 'Alcance con el cliente' },
            text: 'Relevé las necesidades de los clientes y las transformé en requisitos y alcance para el equipo de desarrollo.',
            wins: [],
          },
          {
            period: 'Ene/2015 – Dic/2015',
            role: 'Analista de Sistemas',
            climb: { role: 'Analista de Sistemas', when: '2015', scope: 'Flujos y módulos' },
            text: 'Analicé y optimicé flujos, diseñé los módulos a medida de cada cliente y acompañé pruebas y homologación.',
            wins: [],
          },
          {
            period: 'Ene/2016 – Dic/2018',
            role: 'Gerente de Proyectos',
            climb: { role: 'Gerente de Proyectos', when: '2016 – 2018', scope: 'Proyectos de punta a punta' },
            text: 'Respondí por alcance, cronograma, presupuesto, riesgos y calidad de los proyectos, con la gestión de stakeholders y de la relación con los clientes.',
            wins: [],
          },
        ],
      },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Proyectos propios con IA: de la idea al producto en línea en días.',
    visit: 'Ver proyecto',
    items: [
      {
        key: 'cotacao',
        title: 'Agente de cotización y compras para farmacias',
        text: 'Agente de IA que lee la lista de reposición de la farmacia, entra en los sistemas de pedido de más de 20 proveedores, consulta el precio de cada medicamento, arma un comparativo lado a lado y hace el pedido. Funciona todas las noches, de la cotización a la compra.',
      },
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
      { course: 'Posgrado en Inteligencia Artificial y Computacional', school: 'UFV', year: '2026' },
      { course: 'MBA en Inteligencia Artificial, Data Science y Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Licenciatura en Sistemas de Información', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certificaciones',
  },
  quotes: {
    title: 'Recomendaciones',
    intro: 'Personas que trabajaron conmigo, en sus propias palabras.',
    keys: ['vinicius', 'fernanda', 'nayara'],
  },
  posts: { title: 'Blog', all: 'Ver todos los posts' },
  contact: {
    title: '¿Conversamos?',
    text: 'Me gusta intercambiar ideas sobre producto, agentes de IA y proyectos digitales. Escríbeme por donde prefieras.',
  },
};

export const home: Record<Lang, HomeContent> = { pt, en, es };
