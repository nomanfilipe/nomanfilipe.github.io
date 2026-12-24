// Textos da página inicial. O detalhe completo de cada cargo continua em pt.ts, en.ts e es.ts
// (usado no currículo em PDF). O que estiver entre **asteriscos** aparece em destaque.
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

export type HomeCase = { key: 'cotacao' | 'voos' | 'danfe'; title: string; text: string; link?: string };

/** Agentes de IA feitos na Octadesk: o caminho da conversa e o resultado medido. */
export type HomeAgent = {
  title: string;
  text: string;
  /** Etapas em sequência (aparecem ligadas). */
  flow?: string[];
  /** O que o agente resolve, sem ordem. */
  tasks?: string[];
  /** Resultados medidos; o card fica sem a coluna de números quando não há. */
  metrics?: { value: string; label: string }[];
};

export type HomeContent = {
  role: string;
  pitch: string;
  cta: { talk: string; linkedin: string };
  nav: { journey: string; cases: string; blog: string; cv: string; contact: string };
  /** O que ele faz, em quatro frases, sem números (os números ficam na trajetória). */
  value: { title: string; items: { title: string; text: string }[] };
  journey: { title: string; intro: string; winsLabel: string; climbLabel: string; items: Passage[] };
  agents: { title: string; intro: string; flowLabel: string; tasksLabel: string; items: HomeAgent[] };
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
    'Mais de 10 anos de experiência em gestão de produtos: SaaS conversacional, fintech, saúde, e-commerce e marketplace de alto volume. Atualmente lidero o **domínio Cross** da Octadesk (LWSA): **agentes de IA**, **integrações e automações**, a parceria com a **Meta** e os **novos canais**.\n\nJá montei do zero e liderei times de produto de até **25 pessoas**. Entrego produto com resultado medido em conversão, receita e custo.',
  cta: { talk: 'Vamos conversar', linkedin: 'LinkedIn' },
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
        text: 'SaaS B2B de atendimento conversacional e BSP oficial da Meta.',
        steps: [
          {
            period: 'Jan/2026 – Ago/2026',
            role: 'AI Product Lead',
            climb: { role: 'AI Product Lead', when: 'Jan – Ago 2026', scope: 'Squad de IA, integrações e automações' },
            text: 'Liderei a squad de Inteligência Artificial, Integrações e Automações, responsável pelo WOZ, motor de agentes de IA generativa da Octadesk.',
            wins: [
              '**WOZ 4:** concebi a nova geração do motor, com arquitetura de prompt único, tool calling nativo (function calling), RAG com embeddings e banco vetorial, engenharia de contexto, guardrails e memória de sessão: **+30 p.p.** na taxa de resolução e **−35%** no custo mensal do produto.',
              '**Tarefas automatizadas:** evoluí a funcionalidade para que o agente identifique intenções, colete dados na conversa, armazene em variáveis e se integre a qualquer sistema externo via API.',
              '**CDP:** entrega do Customer Data Platform (CDP) interno, com motor de score.',
            ],
          },
          {
            period: 'Set/2026 – hoje',
            role: 'AI Domain Product Lead',
            climb: { role: 'AI Domain Product Lead', when: 'Set 2026 – hoje', scope: 'Todo o domínio Cross, agora com Meta e Canais' },
            text: 'A partir de setembro, meu escopo cresceu: além de IA, integrações e automações, passei a liderar os pods **Meta** e **Canais**, o que completa o domínio Cross. Respondo por visão, estratégia de produto, roadmap e go-to-market.',
            wins: [
              '**Plataforma de IA:** desenvolvimento de assistente conversacional que cria, otimiza e testa multiagentes, multi-LLM com roteamento de modelos por complexidade, follow-up, governança de IA com métricas de qualidade, observabilidade e LGPD.',
              '**Análise de conversas com IA:** desenvolvi a funcionalidade que minera todas as conversas, agrupa por tema (clusterização), classifica em categorias e subcategorias e destaca as que precisam de atenção. No encerramento ou no transbordo, a IA gera um resumo com motivo do contato, sentimento do cliente e próximos passos. Esse resumo vira memória: na interação seguinte, o agente já conhece o último contato e continua de onde parou.',
              '**Projetos com a Meta:** Conversation Orchestration API (orquestração de conversas) e o WhatsApp Payments (pagamento dentro da conversa), que renderam **US$ 100 mil** em incentivo da Meta.',
              '**Novos canais:** implementação do RCS e do Telegram na plataforma omnichannel, com disparo e atendimento conversacional.',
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
        role: 'Head de Produto',
        text: 'Entrei como Product Manager de produtos financeiros e, em cinco meses, cheguei a Head de Produto do maior e-commerce de máquinas e ferramentas do Brasil.',
        steps: [
          {
            period: 'Out/2023 – Mar/2024',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2023 – 2024', scope: 'Produtos financeiros' },
            text: 'Assumi os produtos financeiros. Consolidei a área, unindo pagamentos, processos e equipes, e cuidei do backlog e do roadmap do ERP B2B.',
            wins: [
              '**Antifraude e conciliação:** liderei a frente que reduziu em **52%** o chargeback aprovado pela mesa manual e elevou a conciliação de recebíveis de **50% para 84%**.',
            ],
          },
          {
            period: 'Mar/2024 – Out/2025',
            role: 'Head de Produto',
            climb: { role: 'Head de Produto', when: '2024 – 2025', scope: 'Canais digitais, 14 pessoas' },
            text: 'Respondi pela estratégia de produto dos canais digitais e omnichannel (e-commerce, app, lojas físicas, PDV e televendas). Liderei 14 pessoas entre PMs, POs e UX/UI Designers, com roadmap guiado por OKRs e gestão de CAPEX e OPEX.',
            wins: [
              '**IA conversacional:** liderei o lançamento de assistente com PLN (NLP) e IA generativa na página de produto: **+5 p.p.** de conversão para o carrinho.',
              '**Catálogo com IA:** liderei a criação da ficha técnica que classifica produtos, extrai e padroniza dados: **R$ 900 mil por ano** de economia com solução terceira e **28%** menos tempo de cadastro.',
              '**Pagamentos:** liderei a refatoração do fluxo de pagamentos do e-commerce: **+5 p.p.** em cartão de crédito e **R$ 1,2 milhão** a menos em chargeback.',
              '**Crédito B2B:** liderei o desenvolvimento do motor de crédito próprio, que aumentou as vendas B2B em **30%**.',
              '**CRM no WhatsApp:** liderei a implantação da recuperação de carrinhos abandonados, com **+400%** de receita.',
              '**Martech:** liderei a unificação dos dados cross-channel da companhia, com **−10%** nos custos de marketing.',
              '**Avaliações com IA:** liderei o lançamento de reviews com fotos, vídeos e resumos gerados por IA: **+316%** de avaliações por mês.',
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
            role: 'Head de Produto',
            climb: { role: 'Head de Produto', when: '2019 – 2020', scope: '0 a 1 da startup' },
            text: 'Assumi o 0 a 1 da startup. Contratei o time de produto, estruturei discovery e delivery e implantei métricas como CSAT e NPS.',
            wins: [
              '**Crescimento:** liderei o lançamento dos primeiros produtos, base para a startup ir de **zero a 7 dígitos de faturamento em 2 anos**.',
            ],
          },
          {
            period: 'Nov/2020 – Mai/2023',
            role: 'CPO (Diretor de Produtos)',
            climb: { role: 'CPO', when: '2020 – 2023', scope: 'Todo o portfólio, 25 pessoas' },
            text: 'Respondi por toda a linha de produtos digitais do grupo e levei a área a 25 pessoas (PMs, POs, QA, UX, UI, UX Writing e UX Research).',
            wins: [
              '**SuperApp:** liderei a criação da wallet B2C Cartão de TODOS, do **zero a 5 milhões de usuários**, integrada ao ERP de saúde, com **500 mil+** consultas agendadas por mês e resultados de exames no app.',
              '**Pagamentos:** liderei o desenvolvimento de todo o ecossistema: gateway com certificação PCI-DSS, motor de recorrência que transaciona **10 dígitos por ano** e cashback closed loop com private label, POS e parceiros como Raia Drogasil, Ultragaz e TIM.',
              '**Crédito e banking:** liderei o desenvolvimento do motor de crédito B2C para procedimentos médicos e odontológicos (**~R$ 10 milhões por ano**) e contas digitais PF e PJ via BaaS (Banking as a Service).',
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
  agents: {
    title: 'Agentes de IA em produção',
    intro: 'Agentes que desenvolvi na Octadesk, com resultado medido.',
    flowLabel: 'Etapas do atendimento',
    tasksLabel: 'O que o agente resolve',
    items: [
      {
        title: 'Agente SDR para o segmento educacional',
        text: 'Atende o lead que chega da campanha na Meta e conduz a conversa até a inscrição no vestibular. A conversão volta para a API da Meta (Conversions API).',
        flow: ['Lead da campanha Meta', 'Pré-qualificação', 'Follow-up', 'Inscrição no vestibular', 'Conversão na Meta'],
        metrics: [
          { value: '+19%', label: 'de inscrições' },
          { value: '1.000', label: 'atendimentos por dia, em média' },
        ],
      },
      {
        title: 'Agente de pós-venda para varejo',
        text: 'Agente de primeiro atendimento integrado à VTEX. Resolve as dúvidas de pós-venda na conversa e, quando há problema, abre o ticket na Octadesk a partir do pedido e dos produtos selecionados.',
        tasks: ['Segunda via de boleto', 'Nota fiscal', 'Status do pagamento', 'Rastreio da compra', 'Ticket na Octadesk'],
        metrics: [
          { value: '+85', label: 'NPS' },
          { value: '+50%', label: 'de resolução E2E (ponta a ponta)' },
        ],
      },
      {
        title: 'Agente de compras para varejo',
        text: 'Atua como concierge: recomenda produtos de acordo com o que o cliente pede e, a partir das escolhas e das quantidades, monta o carrinho de compras.',
        flow: ['Pedido do cliente', 'Recomendação de produtos', 'Escolha e quantidade', 'Carrinho montado'],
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
    'More than 10 years of experience in product management: conversational SaaS, fintech, healthcare, and high-volume e-commerce and marketplaces. I currently lead the **Cross domain** at Octadesk (LWSA): **AI agents**, **integrations and automation**, the **Meta** partnership and **new channels**.\n\nI have built product teams from the ground up and led teams of up to **25 people**. I ship products with results measured in conversion, revenue and cost.',
  cta: { talk: 'Let’s talk', linkedin: 'LinkedIn' },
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
        text: 'B2B conversational customer service SaaS and official Meta BSP.',
        steps: [
          {
            period: 'Jan 2026 – Aug 2026',
            role: 'AI Product Lead',
            climb: { role: 'AI Product Lead', when: 'Jan – Aug 2026', scope: 'AI, integrations and automation squad' },
            text: 'I led the Artificial Intelligence, Integrations and Automation squad, responsible for WOZ, Octadesk’s generative AI agent engine.',
            wins: [
              '**WOZ 4:** I designed the new generation of the engine, with a single-prompt architecture, native tool calling (function calling), RAG with embeddings and a vector database, context engineering, guardrails and session memory: **+30 p.p.** in resolution rate and **−35%** in the product’s monthly cost.',
              '**Automated tasks:** I evolved the feature so the agent identifies intents, collects data in the conversation, stores it in variables and integrates with any external system through APIs.',
              '**CDP:** delivery of the internal Customer Data Platform (CDP), with a scoring engine.',
            ],
          },
          {
            period: 'Sep 2026 – now',
            role: 'AI Domain Product Lead',
            climb: { role: 'AI Domain Product Lead', when: 'Sep 2026 – now', scope: 'Entire Cross domain, now with Meta and Channels' },
            text: 'In September my scope grew: on top of AI, integrations and automation, I took over the **Meta** and **Channels** pods, which completes the Cross domain. I own vision, product strategy, roadmap and go-to-market.',
            wins: [
              '**AI platform:** development of a conversational assistant that builds, optimizes and tests multi-agents, multi-LLM with model routing by complexity, follow-up, AI governance with quality metrics, observability and LGPD compliance.',
              '**AI conversation analytics:** I developed the feature that mines every conversation, groups them by topic (clustering), classifies them into categories and subcategories and flags the ones that need attention. At closing or handoff, AI generates a summary with contact reason, customer sentiment and next steps. That summary becomes memory: in the next interaction, the agent already knows the last contact and picks up where it left off.',
              '**Meta projects:** Conversation Orchestration API (conversation orchestration) and WhatsApp Payments (in-chat payments), which earned **US$100,000** in incentives from Meta.',
              '**New channels:** implementation of RCS and Telegram on the omnichannel platform, for outbound and conversational messaging.',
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
        role: 'Head of Product',
        text: 'I joined as Product Manager for financial products and, within five months, became Head of Product at Brazil’s largest machinery and tools e-commerce.',
        steps: [
          {
            period: 'Oct 2023 – Mar 2024',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2023 – 2024', scope: 'Financial products' },
            text: 'I took on financial products. I consolidated the area, bringing together payments, processes and teams, and managed the backlog and roadmap of the B2B ERP.',
            wins: [
              '**Fraud prevention and reconciliation:** I led the work that cut chargebacks approved by manual review by **52%** and raised receivables reconciliation from **50% to 84%**.',
            ],
          },
          {
            period: 'Mar 2024 – Oct 2025',
            role: 'Head of Product',
            climb: { role: 'Head of Product', when: '2024 – 2025', scope: 'Digital channels, 14 people' },
            text: 'I owned product strategy for the digital and omnichannel channels (e-commerce, app, stores, POS and telesales). I led 14 people across PMs, POs and UX/UI designers, with an OKR-driven roadmap and CAPEX and OPEX management.',
            wins: [
              '**Conversational AI:** I led the launch of an NLP and generative AI assistant on product pages: **+5 p.p.** conversion to cart.',
              '**AI catalog:** I led the creation of the product data sheet that classifies products and extracts and standardizes data: **R$ 900k per year** saved on a third-party tool and **28%** less time to register products.',
              '**Payments:** I led the refactoring of the e-commerce payment flow: **+5 p.p.** in credit card payments and **R$ 1.2 million** less in chargebacks.',
              '**B2B credit:** I led the development of an in-house credit engine that grew B2B sales by **30%**.',
              '**CRM on WhatsApp:** I led the rollout of abandoned cart recovery, with **+400%** revenue.',
              '**Martech:** I led the unification of the company’s cross-channel data, cutting marketing costs by **10%**.',
              '**AI-powered reviews:** I led the launch of reviews with photos, videos and AI-generated summaries: **+316%** reviews per month.',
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
            role: 'Head of Product',
            climb: { role: 'Head of Product', when: '2019 – 2020', scope: 'Startup from 0 to 1' },
            text: 'I took on the startup’s 0 to 1. I hired the product team, set up discovery and delivery and implemented metrics such as CSAT and NPS.',
            wins: [
              '**Growth:** I led the launch of the first products, the foundation for the startup to go from **zero to 7-digit revenue in 2 years**.',
            ],
          },
          {
            period: 'Nov 2020 – May 2023',
            role: 'CPO (Director of Products)',
            climb: { role: 'CPO', when: '2020 – 2023', scope: 'Entire portfolio, 25 people' },
            text: 'I owned the group’s entire digital product line and grew the team to 25 people (PMs, POs, QA, UX, UI, UX writing and UX research).',
            wins: [
              '**SuperApp:** I led the creation of the Cartão de TODOS B2C wallet, from **zero to 5 million users**, integrated with the healthcare ERP, with **500k+** appointments booked per month and test results in the app.',
              '**Payments:** I led the development of the whole ecosystem: a PCI-DSS certified gateway, a recurring payments engine processing **10 digits a year** and closed-loop cashback with private label, POS and partners such as Raia Drogasil, Ultragaz and TIM.',
              '**Credit and banking:** I led the development of a B2C credit engine for medical and dental procedures (**~R$ 10 million a year**) and personal and business digital accounts via BaaS (Banking as a Service).',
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
  agents: {
    title: 'AI agents in production',
    intro: 'Agents I developed at Octadesk, with measured results.',
    flowLabel: 'Conversation stages',
    tasksLabel: 'What the agent handles',
    items: [
      {
        title: 'SDR agent for education',
        text: 'Handles the lead coming from a Meta campaign and carries the conversation through to the university entrance exam enrollment. The conversion is sent back to Meta’s Conversions API.',
        flow: ['Lead from a Meta campaign', 'Pre-qualification', 'Follow-up', 'Entrance exam enrollment', 'Conversion sent to Meta'],
        metrics: [
          { value: '+19%', label: 'enrollments' },
          { value: '1,000', label: 'conversations a day on average' },
        ],
      },
      {
        title: 'Post-sale agent for retail',
        text: 'First-contact agent integrated with VTEX. It answers post-sale questions in the conversation and, when something is wrong, opens a ticket in Octadesk from the order and the selected products.',
        tasks: ['Duplicate boleto', 'Invoice (NF-e)', 'Payment status', 'Order tracking', 'Ticket in Octadesk'],
        metrics: [
          { value: '+85', label: 'NPS' },
          { value: '+50%', label: 'end-to-end (E2E) resolution' },
        ],
      },
      {
        title: 'Shopping agent for retail',
        text: 'Works as a concierge: recommends products based on what the customer asks for and, from their choices and quantities, builds the shopping cart.',
        flow: ['Customer request', 'Product recommendations', 'Choice and quantity', 'Cart built'],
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
    'Más de 10 años de experiencia en gestión de productos: SaaS conversacional, fintech, salud, e-commerce y marketplace de alto volumen. Actualmente lidero el **dominio Cross** de Octadesk (LWSA): **agentes de IA**, **integraciones y automatizaciones**, la alianza con **Meta** y los **nuevos canales**.\n\nHe armado desde cero y liderado equipos de producto de hasta **25 personas**. Entrego productos con resultados medidos en conversión, ingresos y costo.',
  cta: { talk: 'Conversemos', linkedin: 'LinkedIn' },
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
        text: 'SaaS B2B de atención conversacional y BSP oficial de Meta.',
        steps: [
          {
            period: 'Ene/2026 – Ago/2026',
            role: 'AI Product Lead',
            climb: { role: 'AI Product Lead', when: 'Ene – Ago 2026', scope: 'Squad de IA, integraciones y automatizaciones' },
            text: 'Lideré el squad de Inteligencia Artificial, Integraciones y Automatizaciones, responsable de WOZ, el motor de agentes de IA generativa de Octadesk.',
            wins: [
              '**WOZ 4:** diseñé la nueva generación del motor, con arquitectura de prompt único, tool calling nativo (function calling), RAG con embeddings y base de datos vectorial, ingeniería de contexto, guardrails y memoria de sesión: **+30 p.p.** en la tasa de resolución y **−35%** en el costo mensual del producto.',
              '**Tareas automatizadas:** evolucioné la funcionalidad para que el agente identifique intenciones, recopile datos en la conversación, los guarde en variables y se integre con cualquier sistema externo vía API.',
              '**CDP:** entrega de la Customer Data Platform (CDP) interna, con motor de score.',
            ],
          },
          {
            period: 'Sep/2026 – hoy',
            role: 'AI Domain Product Lead',
            climb: { role: 'AI Domain Product Lead', when: 'Sep 2026 – hoy', scope: 'Todo el dominio Cross, ahora con Meta y Canales' },
            text: 'Desde septiembre, mi alcance creció: además de IA, integraciones y automatizaciones, pasé a liderar los pods **Meta** y **Canales**, lo que completa el dominio Cross. Respondo por visión, estrategia de producto, roadmap y go-to-market.',
            wins: [
              '**Plataforma de IA:** desarrollo de asistente conversacional que crea, optimiza y prueba multiagentes, multi-LLM con enrutamiento de modelos por complejidad, follow-up, gobernanza de IA con métricas de calidad, observabilidad y LGPD.',
              '**Análisis de conversaciones con IA:** desarrollé la funcionalidad que mina todas las conversaciones, las agrupa por tema (clusterización), las clasifica en categorías y subcategorías y destaca las que necesitan atención. Al cierre o en la transferencia, la IA genera un resumen con motivo del contacto, sentimiento del cliente y próximos pasos. Ese resumen se convierte en memoria: en la siguiente interacción, el agente ya conoce el último contacto y continúa desde donde quedó.',
              '**Proyectos con Meta:** Conversation Orchestration API (orquestación de conversaciones) y WhatsApp Payments (pago dentro de la conversación), que generaron **US$ 100 mil** en incentivos de Meta.',
              '**Nuevos canales:** implementación de RCS y Telegram en la plataforma omnicanal, con envíos masivos y atención conversacional.',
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
        role: 'Head de Producto',
        text: 'Entré como Product Manager de productos financieros y, en cinco meses, llegué a Head de Producto del mayor e-commerce de máquinas y herramientas de Brasil.',
        steps: [
          {
            period: 'Oct/2023 – Mar/2024',
            role: 'Product Manager',
            climb: { role: 'Product Manager', when: '2023 – 2024', scope: 'Productos financieros' },
            text: 'Asumí los productos financieros. Consolidé el área, uniendo pagos, procesos y equipos, y gestioné el backlog y el roadmap del ERP B2B.',
            wins: [
              '**Antifraude y conciliación:** lideré el frente que redujo en **52%** los contracargos aprobados por revisión manual y elevó la conciliación de cobros de **50% a 84%**.',
            ],
          },
          {
            period: 'Mar/2024 – Oct/2025',
            role: 'Head de Producto',
            climb: { role: 'Head de Producto', when: '2024 – 2025', scope: 'Canales digitales, 14 personas' },
            text: 'Respondí por la estrategia de producto de los canales digitales y omnicanal (e-commerce, app, tiendas, PDV y televentas). Lideré a 14 personas entre PMs, POs y UX/UI Designers, con roadmap guiado por OKRs y gestión de CAPEX y OPEX.',
            wins: [
              '**IA conversacional:** lideré el lanzamiento de un asistente con PLN (NLP) e IA generativa en la página de producto: **+5 p.p.** de conversión al carrito.',
              '**Catálogo con IA:** lideré la creación de la ficha técnica que clasifica productos, extrae y estandariza datos: **R$ 900 mil por año** de ahorro en una solución de terceros y **28%** menos tiempo de registro.',
              '**Pagos:** lideré la refactorización del flujo de pagos del e-commerce: **+5 p.p.** en tarjeta de crédito y **R$ 1,2 millones** menos en contracargos.',
              '**Crédito B2B:** lideré el desarrollo de un motor de crédito propio que aumentó las ventas B2B en un **30%**.',
              '**CRM en WhatsApp:** lideré la implementación de la recuperación de carritos abandonados, con **+400%** de ingresos.',
              '**Martech:** lideré la unificación de los datos cross-channel de la compañía, con **−10%** en costos de marketing.',
              '**Reseñas con IA:** lideré el lanzamiento de reseñas con fotos, videos y resúmenes generados por IA: **+316%** de reseñas por mes.',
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
            role: 'Head de Producto',
            climb: { role: 'Head de Producto', when: '2019 – 2020', scope: '0 a 1 de la startup' },
            text: 'Asumí el 0 a 1 de la startup. Contraté al equipo de producto, estructuré discovery y delivery e implanté métricas como CSAT y NPS.',
            wins: [
              '**Crecimiento:** lideré el lanzamiento de los primeros productos, base para que la startup pasara de **cero a 7 dígitos de facturación en 2 años**.',
            ],
          },
          {
            period: 'Nov/2020 – May/2023',
            role: 'CPO (Director de Productos)',
            climb: { role: 'CPO', when: '2020 – 2023', scope: 'Todo el portafolio, 25 personas' },
            text: 'Respondí por toda la línea de productos digitales del grupo y llevé el área a 25 personas (PMs, POs, QA, UX, UI, UX Writing y UX Research).',
            wins: [
              '**SuperApp:** lideré la creación de la wallet B2C Cartão de TODOS, de **cero a 5 millones de usuarios**, integrada al ERP de salud, con **500 mil+** consultas agendadas por mes y resultados de exámenes en la app.',
              '**Pagos:** lideré el desarrollo de todo el ecosistema: gateway con certificación PCI-DSS, motor de recurrencia que transacciona **10 dígitos por año** y cashback closed loop con private label, POS y socios como Raia Drogasil, Ultragaz y TIM.',
              '**Crédito y banca:** lideré el desarrollo de un motor de crédito B2C para procedimientos médicos y odontológicos (**~R$ 10 millones por año**) y cuentas digitales para personas y empresas vía BaaS (Banking as a Service).',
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
  agents: {
    title: 'Agentes de IA en producción',
    intro: 'Agentes que desarrollé en Octadesk, con resultados medidos.',
    flowLabel: 'Etapas de la atención',
    tasksLabel: 'Qué resuelve el agente',
    items: [
      {
        title: 'Agente SDR para el sector educativo',
        text: 'Atiende al lead que llega de la campaña en Meta y conduce la conversación hasta la inscripción en el examen de admisión. La conversión vuelve a la API de Meta (Conversions API).',
        flow: ['Lead de la campaña en Meta', 'Precalificación', 'Follow-up', 'Inscripción al examen', 'Conversión en Meta'],
        metrics: [
          { value: '+19%', label: 'de inscripciones' },
          { value: '1.000', label: 'atenciones por día, en promedio' },
        ],
      },
      {
        title: 'Agente de posventa para retail',
        text: 'Agente de primera atención integrado a VTEX. Resuelve las dudas de posventa en la conversación y, cuando hay un problema, abre el ticket en Octadesk a partir del pedido y de los productos seleccionados.',
        tasks: ['Segunda vía del boleto', 'Factura (NF-e)', 'Estado del pago', 'Seguimiento del pedido', 'Ticket en Octadesk'],
        metrics: [
          { value: '+85', label: 'NPS' },
          { value: '+50%', label: 'de resolución E2E (de punta a punta)' },
        ],
      },
      {
        title: 'Agente de compras para retail',
        text: 'Actúa como concierge: recomienda productos según lo que pide el cliente y, a partir de sus elecciones y cantidades, arma el carrito de compras.',
        flow: ['Pedido del cliente', 'Recomendación de productos', 'Elección y cantidad', 'Carrito armado'],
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
