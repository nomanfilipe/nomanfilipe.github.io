// Textos da página inicial. O detalhe completo de cada cargo continua em pt.ts, en.ts e es.ts
// (usado no currículo em PDF). O que estiver entre **asteriscos** aparece em destaque.
import type { Lang, CompanyKey } from './shared';

/** Número em destaque e o que ele mede. */
export type Result = { value: string; label: string };

/** Uma linha da lista de entregas: a frente, o que foi feito e o resultado (quando medido). */
export type Win = { area: string; text: string; /** Detalhes da entrega, uma linha curta cada. */ items?: string[]; results?: Result[] };

/** Agente de IA em produção. */
export type HomeAgent = { title: string; text: string; results?: Result[] };

export type Passage = {
  key: CompanyKey;
  company: string;
  /** O maior case da carreira: ganha destaque visual. */
  featured?: boolean;
  place: string;
  /** Cargos na empresa, do mais recente ao primeiro. */
  path: { role: string; when: string }[];
  /** Escopo do cargo mais alto, em uma ou duas frases. */
  scope: string;
  agents?: { title: string; items: HomeAgent[] };
  winsTitle?: string;
  wins?: Win[];
};

export type HomeCase = { key: 'cotacao' | 'boacha' | 'voos' | 'danfe'; title: string; text: string; /** Versão curta para o currículo, que precisa caber em 3 páginas. */ cv?: string; link?: string };

export type HomeContent = {
  role: string;
  pitch: string;
  cta: { talk: string; linkedin: string };
  nav: { journey: string; agents: string; cases: string; blog: string; contact: string };
  /** Frentes de atuação, uma frase cada. */
  value: { title: string; items: { title: string; text: string }[] };
  journey: { title: string; pathLabel: string; featured: string; site: string; items: Passage[]; earlier: { title: string; items: { key: CompanyKey; when: string }[] } };
  cases: { title: string; visit: string; items: HomeCase[] };
  education: {
    title: string;
    items: { course: string; school: string; year: string }[];
    certsTitle: string;
  };
  /** Depoimentos completos, na ordem em que aparecem (o texto vem de pt.ts, en.ts e es.ts). */
  quotes: { title: string; keys: ('nayara' | 'marilia' | 'vinicius' | 'fernanda')[] };
  posts: { title: string; all: string };
  contact: { title: string; text: string };
};

const pt: HomeContent = {
  role: 'AI Product Lead | Head de Produto',
  pitch:
    'Mais de 10 anos de experiência em gestão de produtos: SaaS conversacional, fintech, saúde, e-commerce e marketplace de alto volume. Atualmente lidero o **domínio Cross** da Octadesk (LWSA): **agentes de IA**, **integrações e automações**, a parceria com a **Meta** e os **novos canais**.\n\nMontei times do zero, liderei até **25 pessoas** e entrego produto com resultado medido em conversão, receita e custo.',
  cta: { talk: 'Vamos conversar', linkedin: 'LinkedIn' },
  nav: { journey: 'Trajetória', agents: 'Agentes de IA', cases: 'Projetos', blog: 'Blog', contact: 'Contato' },
  value: {
    title: 'Frentes de atuação',
    items: [
      { title: 'IA generativa e agentes', text: 'Estratégia, arquitetura e governança de agentes de IA com LLMs, RAG, tool calling e MCP.' },
      { title: 'Estratégia de produto', text: 'Visão, roadmap, OKRs e go-to-market, do 0 a 1 à escala.' },
      { title: 'Pagamentos, crédito e e-commerce', text: 'Crescimento em operações B2B, B2C e B2B2C de alto volume.' },
      { title: 'Liderança', text: 'Formação de times, alinhamento com o C-Level e gestão de CAPEX e OPEX.' },
    ],
  },
  journey: {
    title: 'Trajetória',
    pathLabel: 'Cargos na empresa',
    featured: 'Maior case da carreira',
    site: 'Site',
    items: [
      {
        key: 'octadesk',
        company: 'Octadesk (LWSA)',
        place: 'São Paulo, híbrido',
        path: [
          { role: 'AI Domain Product Lead', when: '2026 – hoje' },
          { role: 'AI Product Lead', when: '2026' },
        ],
        scope:
          'Lidero o domínio Cross: IA, integrações e automações, Meta e canais. Respondo por visão, estratégia de produto, roadmap e go-to-market em um SaaS B2B de atendimento conversacional, BSP oficial da Meta. A Octadesk faz parte da LWSA, grupo de capital aberto listado na B3 (LWSA3), dono de marcas como Locaweb, KingHost, Tray, Bling e Vindi.',
        agents: {
          title: 'Use cases de agentes de IA',
          items: [
            {
              title: 'SDR para educação',
              text: 'Do lead da campanha na Meta à inscrição no vestibular, com a conversão de volta na Conversions API.',
              results: [
                { value: '+19%', label: 'de inscrições' },
                { value: '1.000', label: 'atendimentos por dia' },
              ],
            },
            {
              title: 'Pós-venda para varejo',
              text: 'Integrado à VTEX: boleto, nota fiscal, pagamento, rastreio e abertura de ticket.',
              results: [
                { value: '+85', label: 'NPS' },
                { value: '+50%', label: 'de resolução E2E' },
              ],
            },
            {
              title: 'Compras para varejo',
              text: 'Concierge que recomenda produtos e monta o carrinho a partir das escolhas do cliente.',
            },
            {
              title: 'SDR de pré-qualificação',
              text: 'Integrado ao HubSpot: registra a oportunidade, agenda e entrega o resumo ao consultor.',
            },
          ],
        },
        winsTitle: 'Principais entregas',
        wins: [
          {
            area: 'WOZ 4',
            text: 'Concebi a nova geração do motor de agentes, trocando um pipeline de micro-prompts encadeados por prompt único, tool calling nativo, RAG, engenharia de contexto, guardrails e memória de sessão.',
            results: [
              { value: '+30 p.p.', label: 'na taxa de resolução' },
              { value: '−35%', label: 'no custo mensal' },
            ],
          },
          {
            area: 'Projetos com a Meta',
            text: 'Conversation Orchestration API e WhatsApp Payments.',
            results: [{ value: 'US$ 100 mil', label: 'em incentivo da Meta' }],
          },
          {
            area: 'Plataforma de IA',
            text: 'Assistente que cria, otimiza e testa multiagentes, com multi-LLM, roteamento por complexidade, observabilidade e governança (LGPD).',
          },
          {
            area: 'Análise de conversas',
            text: 'Desenvolvi a IA que agrupa conversas por tema, lê o sentimento do cliente e gera o resumo que vira memória do agente.',
          },
          {
            area: 'Automações e CDP',
            text: 'Tarefas automatizadas que se integram a qualquer sistema via API e Customer Data Platform interno com motor de score.',
          },
          { area: 'Novos canais', text: 'RCS e Telegram na plataforma omnichannel, com disparo e atendimento.' },
        ],
      },
      {
        key: 'lojadomecanico',
        company: 'Loja do Mecânico',
        place: 'Barueri – SP',
        path: [
          { role: 'Head de Produto', when: '2024 – 2025' },
          { role: 'Product Manager', when: '2023 – 2024' },
        ],
        scope:
          'Liderei a estratégia de produto dos canais digitais e omnichannel (site, app, lojas físicas, PDV e televendas), com foco em conversão, pagamentos e crédito. Respondi por visão, roadmap por OKRs e gestão de CAPEX e OPEX, à frente de um time de 14 pessoas. A Loja do Mecânico é o maior e-commerce de máquinas e ferramentas do Brasil, controlado pela eB Capital, com cerca de 50 mil itens no portfólio e lojas físicas em São Paulo e Belo Horizonte.',
        winsTitle: 'Entregas que liderei',
        wins: [
          { area: 'CRM no WhatsApp', text: 'Recuperação de carrinhos abandonados.', results: [{ value: '+5 p.p.', label: 'de conversão' }, { value: '+400%', label: 'de receita' }] },
          { area: 'Crédito B2B', text: 'Motor de crédito próprio.', results: [{ value: '+30%', label: 'em vendas B2B' }] },
          {
            area: 'Pagamentos',
            text: 'Refatoração do fluxo de pagamentos, com +5 p.p. em cartão de crédito.',
            results: [{ value: 'R$ 1,2 milhão', label: 'a menos em chargeback' }],
          },
          {
            area: 'Catálogo com IA',
            text: 'Classificação e padronização de dados de produto, com 28% menos tempo de cadastro.',
            results: [{ value: 'R$ 900 mil', label: 'de economia por ano' }],
          },
          {
            area: 'IA conversacional',
            text: 'Assistente com PLN e IA generativa na página de produto.',
            results: [{ value: '+5 p.p.', label: 'de conversão para o carrinho' }],
          },
          {
            area: 'Avaliações com IA',
            text: 'Reviews com fotos, vídeos e resumos gerados por IA.',
            results: [{ value: '+316%', label: 'de avaliações por mês' }],
          },
          {
            area: 'Antifraude e conciliação',
            text: 'Conciliação de recebíveis de 50% para 84%.',
            results: [{ value: '−52%', label: 'de chargeback na mesa manual' }, { value: '−0,1 p.p.', label: 'no chargeback anual' }],
          },
          { area: 'Martech', text: 'Dados cross-channel unificados.', results: [{ value: '−10%', label: 'em custos de marketing' }] },
        ],
      },
      {
        key: 'maistodos',
        featured: true,
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        place: 'Ribeirão Preto – SP',
        path: [
          { role: 'CPO (Diretor de Produtos)', when: '2020 – 2023' },
          { role: 'Head de Produto', when: '2019 – 2020' },
          { role: 'Product Manager', when: '2019' },
        ],
        scope:
          'Liderei o portfólio digital da Mais TODOS, do 0 a 1 da startup de tecnologia à direção de produto: app, pagamentos, crédito, contas digitais e portais B2B. Respondi por visão, roadmap e ciclo de vida dos produtos, muito ligados ao Cartão de TODOS e em intersecção com as outras unidades de negócio do grupo. Faturamento de 7 dígitos em 2 anos. A Mais TODOS é a empresa de tecnologia do Grupo Cartão de TODOS, cartão de benefícios com foco em saúde e base de 20 milhões de beneficiários.',
        winsTitle: 'Entregas que liderei',
        wins: [
          {
            area: 'SuperApp',
            text: 'Wallet B2C Cartão de TODOS, criada do zero e integrada ao ERP de saúde das clínicas.',
            items: [
              'Agendamento de consultas e resultados de exames no app',
              'Recuperação de mensalidades dentro do app',
              'Base de 20 milhões de beneficiários',
              'APIs de parceiros como Raia Drogasil, Ultragaz, TIM e AWIN',
            ],
            results: [
              { value: '5 milhões', label: 'de usuários, a partir do zero' },
              { value: '500 mil+', label: 'consultas agendadas por mês' },
              { value: 'R$ 200 mil+', label: 'por mês em mensalidades recuperadas no app' },
            ],
          },
          {
            area: 'Startup',
            text: 'O 0 a 1 da startup de tecnologia do grupo, da ideação ao mercado.',
            items: [
              'Lançamento dos primeiros produtos da companhia',
              'Discovery, delivery e lean inception estruturados do zero',
              'Métricas de engajamento e satisfação: CSAT, NPS e F4P',
            ],
            results: [{ value: '7 dígitos', label: 'de faturamento em 2 anos' }],
          },
          {
            area: 'Pagamentos',
            text: 'A infraestrutura de pagamentos do grupo, construída do zero.',
            items: [
              'Gateway próprio, da primeira linha à certificação PCI-DSS',
              'Motor de recorrência inteligente para as assinaturas',
            ],
            results: [{ value: '10 dígitos', label: 'por ano na recorrência' }],
          },
          {
            area: 'Cashback e fidelidade',
            text: 'Plataforma unificada de lojistas, com cashback closed loop.',
            items: [
              'Private label e POS em toda a rede de parceiros',
              'Parceiros como Raia Drogasil, Ultragaz e TIM',
            ],
            results: [{ value: 'R$ 2 milhões+', label: 'de cashback gerado por mês' }],
          },
          {
            area: 'Crédito',
            text: 'Motor de crédito conectado a vários parceiros financeiros.',
            items: [
              'Financiamento de procedimentos odontológicos e médicos',
              'Crédito para clínicas e franquias',
            ],
            results: [{ value: '~R$ 10 milhões', label: 'por ano em crédito' }],
          },
          {
            area: 'Banking',
            text: 'Dois bancos digitais construídos do zero via BaaS, integrados a todo o ecossistema de pagamentos.',
            items: ['Banco PF, para pessoas físicas', 'Banco PJ, para empresas'],
            results: [{ value: '2', label: 'bancos digitais, PF e PJ' }],
          },
          {
            area: 'Portais B2B e B2B2C',
            text: 'Compra de cestas de produtos e serviços pelos lojistas e pelas unidades de negócio.',
          },
          {
            area: 'Área de produto',
            text: 'Montada do zero, com 25 pessoas: PMs, POs, QA, UX, UI, UX Writing e UX Research.',
            items: [
              'Visão, roadmap e ciclo de vida do portfólio digital da Mais TODOS',
              'Decisões conduzidas com o C-Level de tecnologia, marketing, operações e vendas',
              'Contratação e desenvolvimento do time, com cultura orientada a dados',
            ],
          },
        ],
      },
      {
        key: 'genialsoft',
        company: 'Genialsoft',
        place: 'Belo Horizonte – MG',
        path: [
          { role: 'Gerente de Projetos', when: '2016 – 2018' },
          { role: 'Analista de Sistemas', when: '2015' },
          { role: 'Analista de Requisitos', when: '2014' },
        ],
        scope:
          'Projetos de software de ponta a ponta para indústria, alimentos, gás, segurança e saúde, com clientes como PifPaf, Promed e Gasox.',
      },
    ],
    earlier: {
      title: 'Início da carreira',
      items: [
        { key: 'boacha', when: '2012 – 2014' },
        { key: 'usiminas', when: '2004 – 2005' },
        { key: 'cenibra', when: '2004' },
      ],
    },
  },
  cases: {
    title: 'Projetos próprios com IA',
    visit: 'Ver projeto',
    items: [
      {
        key: 'cotacao',
        title: 'Agente de IA que cota medicamentos em mais de 20 fornecedores e já faz a compra',
        text: 'Toda noite, lê a lista de reposição da farmácia, compara preço e condição de pagamento de cada fornecedor e envia o pedido.',
        cv: 'Lê a lista de reposição da farmácia, compara preços e condições e envia o pedido, toda noite.',
      },
      {
        key: 'boacha',
        title: 'Website imersivo com produtos em 3D e captação de revendedores',
        text: 'Para a Produtos Boachá: catálogo digital, pedidos de revenda e de festas, SEO e GEO. No ar em produtosboacha.com.br.',
        cv: 'Produtos Boachá, com SEO e GEO. No ar em produtosboacha.com.br.',
      },
      {
        key: 'voos',
        title: 'Agente de viagens que caça passagens baratas e leva direto à compra',
        text: 'Monitora 28 destinos a partir de Ribeirão Preto, 3 vezes por dia, e avisa quando o preço cai. Do zero ao ar em um dia.',
        cv: '28 destinos, 3 vezes por dia. Do zero ao ar em um dia.',
      },
      {
        key: 'danfe',
        title: 'API gratuita que transforma XML de NF-e em PDF com link público na hora',
        text: 'Sem cadastro, sem chave e sem custo por documento. No ar em menos de 24 horas.',
        cv: 'No ar em menos de 24 horas.',
      },
    ],
  },
  education: {
    title: 'Formação',
    items: [
      { course: 'Pós-graduação em Inteligência Artificial e Computacional', school: 'UFV', year: '2026' },
      { course: 'MBA em Inteligência Artificial, Data Science e Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Graduação em Sistemas de Informação', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certificações',
  },
  quotes: { title: 'Recomendações', keys: ['vinicius', 'fernanda', 'nayara'] },
  posts: { title: 'Blog', all: 'Ver todos os posts' },
  contact: { title: 'Vamos conversar', text: 'Para trocar ideias sobre produto, agentes de IA e projetos digitais.' },
};

const en: HomeContent = {
  role: 'AI Product Lead | Head of Product',
  pitch:
    'More than 10 years of experience in product management: conversational SaaS, fintech, healthcare, and high-volume e-commerce and marketplaces. I currently lead the **Cross domain** at Octadesk (LWSA): **AI agents**, **integrations and automation**, the **Meta** partnership and **new channels**.\n\nI have built teams from the ground up, led up to **25 people** and ship products with results measured in conversion, revenue and cost.',
  cta: { talk: 'Let’s talk', linkedin: 'LinkedIn' },
  nav: { journey: 'Experience', agents: 'AI agents', cases: 'Projects', blog: 'Blog', contact: 'Contact' },
  value: {
    title: 'Areas of focus',
    items: [
      { title: 'Generative AI and agents', text: 'Strategy, architecture and governance of AI agents with LLMs, RAG, tool calling and MCP.' },
      { title: 'Product strategy', text: 'Vision, roadmap, OKRs and go-to-market, from 0 to 1 to scale.' },
      { title: 'Payments, credit and e-commerce', text: 'Growth in high-volume B2B, B2C and B2B2C operations.' },
      { title: 'Leadership', text: 'Team building, C-level alignment, and CAPEX and OPEX management.' },
    ],
  },
  journey: {
    title: 'Experience',
    pathLabel: 'Roles at the company',
    featured: 'Career-defining case',
    site: 'Website',
    items: [
      {
        key: 'octadesk',
        company: 'Octadesk (LWSA)',
        place: 'São Paulo, hybrid',
        path: [
          { role: 'AI Domain Product Lead', when: '2026 – now' },
          { role: 'AI Product Lead', when: '2026' },
        ],
        scope:
          'I lead the Cross domain: AI, integrations and automation, Meta and channels. I own vision, product strategy, roadmap and go-to-market at a B2B conversational customer service SaaS and official Meta BSP. Octadesk is part of LWSA, a publicly traded group listed on B3 (LWSA3) that owns brands such as Locaweb, KingHost, Tray, Bling and Vindi.',
        agents: {
          title: 'AI agent use cases',
          items: [
            {
              title: 'SDR for education',
              text: 'From the Meta campaign lead to the entrance exam enrollment, with the conversion sent back to the Conversions API.',
              results: [
                { value: '+19%', label: 'enrollments' },
                { value: '1,000', label: 'conversations a day' },
              ],
            },
            {
              title: 'Post-sale for retail',
              text: 'Integrated with VTEX: bank slips, invoices, payment status, tracking and ticket creation.',
              results: [
                { value: '+85', label: 'NPS' },
                { value: '+50%', label: 'E2E resolution' },
              ],
            },
            {
              title: 'Shopping for retail',
              text: 'A concierge that recommends products and builds the cart from the customer’s choices.',
            },
            {
              title: 'Pre-qualification SDR',
              text: 'Integrated with HubSpot: logs the deal, books the meeting and hands the summary to the consultant.',
            },
          ],
        },
        winsTitle: 'Key results',
        wins: [
          {
            area: 'WOZ 4',
            text: 'I designed the new generation of the agent engine, replacing a pipeline of chained micro-prompts with a single prompt, native tool calling, RAG, context engineering, guardrails and session memory.',
            results: [
              { value: '+30 p.p.', label: 'in resolution rate' },
              { value: '−35%', label: 'in monthly cost' },
            ],
          },
          {
            area: 'Meta projects',
            text: 'Conversation Orchestration API and WhatsApp Payments.',
            results: [{ value: 'US$100,000', label: 'in incentives from Meta' }],
          },
          {
            area: 'AI platform',
            text: 'An assistant that builds, optimizes and tests multi-agents, with multi-LLM, routing by complexity, observability and governance (LGPD).',
          },
          {
            area: 'Conversation analytics',
            text: 'I developed the AI that groups conversations by topic, reads customer sentiment and writes the summary that becomes the agent’s memory.',
          },
          {
            area: 'Automation and CDP',
            text: 'Automated tasks that integrate with any system through APIs, and an internal Customer Data Platform with a scoring engine.',
          },
          { area: 'New channels', text: 'RCS and Telegram on the omnichannel platform, for outbound and conversational messaging.' },
        ],
      },
      {
        key: 'lojadomecanico',
        company: 'Loja do Mecânico',
        place: 'Barueri, Brazil',
        path: [
          { role: 'Head of Product', when: '2024 – 2025' },
          { role: 'Product Manager', when: '2023 – 2024' },
        ],
        scope:
          'I led product strategy for the digital and omnichannel channels (website, app, physical stores, POS and telesales), focused on conversion, payments and credit. I owned vision, an OKR-driven roadmap and CAPEX and OPEX management, leading a team of 14. Loja do Mecânico is Brazil’s largest machinery and tools e-commerce, controlled by eB Capital, with about 50,000 items in its portfolio and physical stores in São Paulo and Belo Horizonte.',
        winsTitle: 'Results I led',
        wins: [
          { area: 'CRM on WhatsApp', text: 'Abandoned cart recovery.', results: [{ value: '+5 p.p.', label: 'conversion' }, { value: '+400%', label: 'revenue' }] },
          { area: 'B2B credit', text: 'In-house credit engine.', results: [{ value: '+30%', label: 'in B2B sales' }] },
          {
            area: 'Payments',
            text: 'Payment flow refactoring, with +5 p.p. in credit card payments.',
            results: [{ value: 'R$ 1.2 million', label: 'less in chargebacks' }],
          },
          {
            area: 'AI catalog',
            text: 'Product data classification and standardization, with 28% less time to register products.',
            results: [{ value: 'R$ 900k', label: 'saved per year' }],
          },
          {
            area: 'Conversational AI',
            text: 'NLP and generative AI assistant on product pages.',
            results: [{ value: '+5 p.p.', label: 'conversion to cart' }],
          },
          {
            area: 'AI-powered reviews',
            text: 'Reviews with photos, videos and AI-generated summaries.',
            results: [{ value: '+316%', label: 'reviews per month' }],
          },
          {
            area: 'Fraud and reconciliation',
            text: 'Receivables reconciliation from 50% to 84%.',
            results: [{ value: '−52%', label: 'chargebacks in manual review' }, { value: '−0.1 p.p.', label: 'annual chargeback rate' }],
          },
          { area: 'Martech', text: 'Unified cross-channel data.', results: [{ value: '−10%', label: 'in marketing costs' }] },
        ],
      },
      {
        key: 'maistodos',
        featured: true,
        company: 'Mais TODOS (Cartão de TODOS Group)',
        place: 'Ribeirão Preto, Brazil',
        path: [
          { role: 'CPO (Director of Products)', when: '2020 – 2023' },
          { role: 'Head of Product', when: '2019 – 2020' },
          { role: 'Product Manager', when: '2019' },
        ],
        scope:
          'I led Mais TODOS’ digital portfolio, from the 0 to 1 of the technology startup to product leadership: app, payments, credit, digital accounts and B2B portals. I owned vision, roadmap and product lifecycle, closely tied to Cartão de TODOS and intersecting with the group’s other business units. 7-digit revenue in 2 years. Mais TODOS is the technology company of the Cartão de TODOS Group, a health-focused benefits card with a base of 20 million beneficiaries.',
        winsTitle: 'Results I led',
        wins: [
          {
            area: 'SuperApp',
            text: 'Cartão de TODOS B2C wallet, built from scratch and integrated with the clinics’ healthcare ERP.',
            items: [
              'Appointment booking and lab results in the app',
              'Membership fee recovery inside the app',
              'A base of 20 million beneficiaries',
              'Partner APIs such as Raia Drogasil, Ultragaz, TIM and AWIN',
            ],
            results: [
              { value: '5 million', label: 'users, starting from zero' },
              { value: '500k+', label: 'appointments booked per month' },
              { value: 'R$ 200k+', label: 'per month in membership fees recovered in the app' },
            ],
          },
          {
            area: 'Startup',
            text: 'The 0 to 1 of the group’s technology startup, from ideation to market.',
            items: [
              'Launch of the company’s first products',
              'Discovery, delivery and lean inception set up from scratch',
              'Engagement and satisfaction metrics: CSAT, NPS and F4P',
            ],
            results: [{ value: '7 digits', label: 'in revenue within 2 years' }],
          },
          {
            area: 'Payments',
            text: 'The group’s payment infrastructure, built from scratch.',
            items: [
              'In-house gateway, from the first line of code to PCI-DSS certification',
              'Smart recurring billing engine for subscriptions',
            ],
            results: [{ value: '10 digits', label: 'a year in recurring payments' }],
          },
          {
            area: 'Cashback and loyalty',
            text: 'Unified merchant platform with closed-loop cashback.',
            items: [
              'Private label and POS across the partner network',
              'Partners such as Raia Drogasil, Ultragaz and TIM',
            ],
            results: [{ value: 'R$ 2 million+', label: 'in cashback generated per month' }],
          },
          {
            area: 'Credit',
            text: 'Credit engine connected to multiple financial partners.',
            items: [
              'Financing for dental and medical procedures',
              'Credit for clinics and franchises',
            ],
            results: [{ value: '~R$ 10 million', label: 'a year in credit' }],
          },
          {
            area: 'Banking',
            text: 'Two digital banks built from scratch via BaaS, integrated with the whole payments ecosystem.',
            items: ['Personal bank, for individuals', 'Business bank, for companies'],
            results: [{ value: '2', label: 'digital banks, personal and business' }],
          },
          {
            area: 'B2B and B2B2C portals',
            text: 'Purchase of product and service bundles by merchants and business units.',
          },
          {
            area: 'Product organization',
            text: 'Built from scratch, with 25 people: PMs, POs, QA, UX, UI, UX Writing and UX Research.',
            items: [
              'Vision, roadmap and lifecycle of Mais TODOS’ digital portfolio',
              'Decisions driven with the C-Level in technology, marketing, operations and sales',
              'Hiring and developing the team, with a data-driven culture',
            ],
          },
        ],
      },
      {
        key: 'genialsoft',
        company: 'Genialsoft',
        place: 'Belo Horizonte, Brazil',
        path: [
          { role: 'Project Manager', when: '2016 – 2018' },
          { role: 'Systems Analyst', when: '2015' },
          { role: 'Requirements Analyst', when: '2014' },
        ],
        scope:
          'End-to-end software projects for the industrial, food, gas, security and healthcare segments, with clients such as PifPaf, Promed and Gasox.',
      },
    ],
    earlier: {
      title: 'Early career',
      items: [
        { key: 'boacha', when: '2012 – 2014' },
        { key: 'usiminas', when: '2004 – 2005' },
        { key: 'cenibra', when: '2004' },
      ],
    },
  },
  cases: {
    title: 'Side projects with AI',
    visit: 'See project',
    items: [
      {
        key: 'cotacao',
        title: 'AI agent that quotes medicines with 20+ suppliers and places the order',
        text: 'Every night, it reads the pharmacy restock list, compares prices and payment terms from each supplier and sends the order.',
        cv: 'Reads the pharmacy restock list, compares prices and terms and sends the order, every night.',
      },
      {
        key: 'boacha',
        title: 'Immersive website with 3D products and reseller lead capture',
        text: 'For Produtos Boachá: digital catalog, reseller and party requests, SEO and GEO. Live at produtosboacha.com.br.',
        cv: 'Produtos Boachá, with SEO and GEO. Live at produtosboacha.com.br.',
      },
      {
        key: 'voos',
        title: 'Travel agent that hunts down cheap flights and takes you straight to booking',
        text: 'Tracks 28 destinations from Ribeirão Preto, 3 times a day, and alerts when prices drop. From zero to live in one day.',
        cv: '28 destinations. Live in one day.',
      },
      {
        key: 'danfe',
        title: 'Free API that instantly turns Brazilian e-invoice XML into a PDF with a public link',
        text: 'No sign-up, no API key and no cost per document. Live in under 24 hours.',
        cv: 'Live in under 24 hours.',
      },
    ],
  },
  education: {
    title: 'Education',
    items: [
      { course: 'Postgraduate in Artificial and Computational Intelligence', school: 'UFV', year: '2026' },
      { course: 'MBA in Artificial Intelligence, Data Science and Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Bachelor’s in Information Systems', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certifications',
  },
  quotes: { title: 'Recommendations', keys: ['vinicius', 'fernanda', 'nayara'] },
  posts: { title: 'Blog', all: 'See all posts' },
  contact: { title: 'Let’s talk', text: 'To exchange ideas about product, AI agents and digital projects.' },
};

const es: HomeContent = {
  role: 'AI Product Lead | Head de Producto',
  pitch:
    'Más de 10 años de experiencia en gestión de productos: SaaS conversacional, fintech, salud, e-commerce y marketplace de alto volumen. Actualmente lidero el **dominio Cross** de Octadesk (LWSA): **agentes de IA**, **integraciones y automatizaciones**, la alianza con **Meta** y los **nuevos canales**.\n\nArmé equipos desde cero, lideré hasta **25 personas** y entrego productos con resultados medidos en conversión, ingresos y costo.',
  cta: { talk: 'Conversemos', linkedin: 'LinkedIn' },
  nav: { journey: 'Trayectoria', agents: 'Agentes de IA', cases: 'Proyectos', blog: 'Blog', contact: 'Contacto' },
  value: {
    title: 'Áreas de actuación',
    items: [
      { title: 'IA generativa y agentes', text: 'Estrategia, arquitectura y gobernanza de agentes de IA con LLMs, RAG, tool calling y MCP.' },
      { title: 'Estrategia de producto', text: 'Visión, roadmap, OKRs y go-to-market, del 0 a 1 a la escala.' },
      { title: 'Pagos, crédito y e-commerce', text: 'Crecimiento en operaciones B2B, B2C y B2B2C de alto volumen.' },
      { title: 'Liderazgo', text: 'Formación de equipos, alineación con el C-Level y gestión de CAPEX y OPEX.' },
    ],
  },
  journey: {
    title: 'Trayectoria',
    pathLabel: 'Cargos en la empresa',
    featured: 'Mayor caso de mi carrera',
    site: 'Sitio',
    items: [
      {
        key: 'octadesk',
        company: 'Octadesk (LWSA)',
        place: 'São Paulo, híbrido',
        path: [
          { role: 'AI Domain Product Lead', when: '2026 – hoy' },
          { role: 'AI Product Lead', when: '2026' },
        ],
        scope:
          'Lidero el dominio Cross: IA, integraciones y automatizaciones, Meta y canales. Respondo por visión, estrategia de producto, roadmap y go-to-market en un SaaS B2B de atención conversacional, BSP oficial de Meta. Octadesk forma parte de LWSA, grupo de capital abierto listado en la B3 (LWSA3), dueño de marcas como Locaweb, KingHost, Tray, Bling y Vindi.',
        agents: {
          title: 'Casos de uso de agentes de IA',
          items: [
            {
              title: 'SDR para educación',
              text: 'Del lead de la campaña en Meta a la inscripción en el examen de admisión, con la conversión de vuelta en la Conversions API.',
              results: [
                { value: '+19%', label: 'de inscripciones' },
                { value: '1.000', label: 'atenciones por día' },
              ],
            },
            {
              title: 'Posventa para retail',
              text: 'Integrado a VTEX: boleto, factura, pago, seguimiento y apertura de ticket.',
              results: [
                { value: '+85', label: 'NPS' },
                { value: '+50%', label: 'de resolución E2E' },
              ],
            },
            {
              title: 'Compras para retail',
              text: 'Concierge que recomienda productos y arma el carrito a partir de las elecciones del cliente.',
            },
            {
              title: 'SDR de precalificación',
              text: 'Integrado a HubSpot: registra la oportunidad, agenda y entrega el resumen al consultor.',
            },
          ],
        },
        winsTitle: 'Principales entregas',
        wins: [
          {
            area: 'WOZ 4',
            text: 'Diseñé la nueva generación del motor de agentes, reemplazando un pipeline de micro-prompts encadenados por prompt único, tool calling nativo, RAG, ingeniería de contexto, guardrails y memoria de sesión.',
            results: [
              { value: '+30 p.p.', label: 'en la tasa de resolución' },
              { value: '−35%', label: 'en el costo mensual' },
            ],
          },
          {
            area: 'Proyectos con Meta',
            text: 'Conversation Orchestration API y WhatsApp Payments.',
            results: [{ value: 'US$ 100 mil', label: 'en incentivos de Meta' }],
          },
          {
            area: 'Plataforma de IA',
            text: 'Asistente que crea, optimiza y prueba multiagentes, con multi-LLM, enrutamiento por complejidad, observabilidad y gobernanza (LGPD).',
          },
          {
            area: 'Análisis de conversaciones',
            text: 'Desarrollé la IA que agrupa conversaciones por tema, lee el sentimiento del cliente y genera el resumen que se convierte en memoria del agente.',
          },
          {
            area: 'Automatizaciones y CDP',
            text: 'Tareas automatizadas que se integran con cualquier sistema vía API y Customer Data Platform interna con motor de score.',
          },
          { area: 'Nuevos canales', text: 'RCS y Telegram en la plataforma omnicanal, con envíos masivos y atención.' },
        ],
      },
      {
        key: 'lojadomecanico',
        company: 'Loja do Mecânico',
        place: 'Barueri, Brasil',
        path: [
          { role: 'Head de Producto', when: '2024 – 2025' },
          { role: 'Product Manager', when: '2023 – 2024' },
        ],
        scope:
          'Lideré la estrategia de producto de los canales digitales y omnicanal (sitio, app, tiendas físicas, PDV y televentas), con foco en conversión, pagos y crédito. Respondí por visión, roadmap por OKRs y gestión de CAPEX y OPEX, al frente de un equipo de 14 personas. Loja do Mecânico es el mayor e-commerce de máquinas y herramientas de Brasil, controlado por eB Capital, con cerca de 50 mil artículos en su portafolio y tiendas físicas en São Paulo y Belo Horizonte.',
        winsTitle: 'Entregas que lideré',
        wins: [
          { area: 'CRM en WhatsApp', text: 'Recuperación de carritos abandonados.', results: [{ value: '+5 p.p.', label: 'de conversión' }, { value: '+400%', label: 'de ingresos' }] },
          { area: 'Crédito B2B', text: 'Motor de crédito propio.', results: [{ value: '+30%', label: 'en ventas B2B' }] },
          {
            area: 'Pagos',
            text: 'Refactorización del flujo de pagos, con +5 p.p. en tarjeta de crédito.',
            results: [{ value: 'R$ 1,2 millones', label: 'menos en contracargos' }],
          },
          {
            area: 'Catálogo con IA',
            text: 'Clasificación y estandarización de datos de producto, con 28% menos tiempo de registro.',
            results: [{ value: 'R$ 900 mil', label: 'de ahorro por año' }],
          },
          {
            area: 'IA conversacional',
            text: 'Asistente con PLN e IA generativa en la página de producto.',
            results: [{ value: '+5 p.p.', label: 'de conversión al carrito' }],
          },
          {
            area: 'Reseñas con IA',
            text: 'Reseñas con fotos, videos y resúmenes generados por IA.',
            results: [{ value: '+316%', label: 'de reseñas por mes' }],
          },
          {
            area: 'Antifraude y conciliación',
            text: 'Conciliación de cobros de 50% a 84%.',
            results: [{ value: '−52%', label: 'de contracargos en revisión manual' }, { value: '−0,1 p.p.', label: 'en la tasa anual de contracargos' }],
          },
          { area: 'Martech', text: 'Datos cross-channel unificados.', results: [{ value: '−10%', label: 'en costos de marketing' }] },
        ],
      },
      {
        key: 'maistodos',
        featured: true,
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        place: 'Ribeirão Preto, Brasil',
        path: [
          { role: 'CPO (Director de Productos)', when: '2020 – 2023' },
          { role: 'Head de Producto', when: '2019 – 2020' },
          { role: 'Product Manager', when: '2019' },
        ],
        scope:
          'Lideré el portafolio digital de Mais TODOS, del 0 a 1 de la startup de tecnología a la dirección de producto: app, pagos, crédito, cuentas digitales y portales B2B. Respondí por visión, roadmap y ciclo de vida de los productos, muy ligados a Cartão de TODOS y en intersección con las demás unidades de negocio del grupo. Facturación de 7 dígitos en 2 años. Mais TODOS es la empresa de tecnología del Grupo Cartão de TODOS, tarjeta de beneficios con foco en salud y una base de 20 millones de beneficiarios.',
        winsTitle: 'Entregas que lideré',
        wins: [
          {
            area: 'SuperApp',
            text: 'Wallet B2C Cartão de TODOS, creada desde cero e integrada al ERP de salud de las clínicas.',
            items: [
              'Agenda de consultas y resultados de exámenes en la app',
              'Recuperación de mensualidades dentro de la app',
              'Base de 20 millones de beneficiarios',
              'APIs de socios como Raia Drogasil, Ultragaz, TIM y AWIN',
            ],
            results: [
              { value: '5 millones', label: 'de usuarios, desde cero' },
              { value: '500 mil+', label: 'consultas agendadas por mes' },
              { value: 'R$ 200 mil+', label: 'al mes en mensualidades recuperadas en la app' },
            ],
          },
          {
            area: 'Startup',
            text: 'El 0 a 1 de la startup de tecnología del grupo, de la ideación al mercado.',
            items: [
              'Lanzamiento de los primeros productos de la compañía',
              'Discovery, delivery y lean inception estructurados desde cero',
              'Métricas de engagement y satisfacción: CSAT, NPS y F4P',
            ],
            results: [{ value: '7 dígitos', label: 'de facturación en 2 años' }],
          },
          {
            area: 'Pagos',
            text: 'La infraestructura de pagos del grupo, construida desde cero.',
            items: [
              'Gateway propio, de la primera línea a la certificación PCI-DSS',
              'Motor de recurrencia inteligente para las suscripciones',
            ],
            results: [{ value: '10 dígitos', label: 'por año en recurrencia' }],
          },
          {
            area: 'Cashback y fidelización',
            text: 'Plataforma unificada de comercios, con cashback closed loop.',
            items: [
              'Private label y POS en toda la red de socios',
              'Socios como Raia Drogasil, Ultragaz y TIM',
            ],
            results: [{ value: 'R$ 2 millones+', label: 'de cashback generado al mes' }],
          },
          {
            area: 'Crédito',
            text: 'Motor de crédito conectado a varios socios financieros.',
            items: [
              'Financiamiento de procedimientos odontológicos y médicos',
              'Crédito para clínicas y franquicias',
            ],
            results: [{ value: '~R$ 10 millones', label: 'por año en crédito' }],
          },
          {
            area: 'Banca',
            text: 'Dos bancos digitales construidos desde cero vía BaaS, integrados a todo el ecosistema de pagos.',
            items: ['Banco para personas', 'Banco para empresas'],
            results: [{ value: '2', label: 'bancos digitales, personas y empresas' }],
          },
          {
            area: 'Portales B2B y B2B2C',
            text: 'Compra de canastas de productos y servicios por comercios y unidades de negocio.',
          },
          {
            area: 'Área de producto',
            text: 'Armada desde cero, con 25 personas: PMs, POs, QA, UX, UI, UX Writing y UX Research.',
            items: [
              'Visión, roadmap y ciclo de vida del portafolio digital de Mais TODOS',
              'Decisiones conducidas con el C-Level de tecnología, marketing, operaciones y ventas',
              'Contratación y desarrollo del equipo, con cultura orientada a datos',
            ],
          },
        ],
      },
      {
        key: 'genialsoft',
        company: 'Genialsoft',
        place: 'Belo Horizonte, Brasil',
        path: [
          { role: 'Gerente de Proyectos', when: '2016 – 2018' },
          { role: 'Analista de Sistemas', when: '2015' },
          { role: 'Analista de Requisitos', when: '2014' },
        ],
        scope:
          'Proyectos de software de punta a punta para industria, alimentos, gas, seguridad y salud, con clientes como PifPaf, Promed y Gasox.',
      },
    ],
    earlier: {
      title: 'Inicio de carrera',
      items: [
        { key: 'boacha', when: '2012 – 2014' },
        { key: 'usiminas', when: '2004 – 2005' },
        { key: 'cenibra', when: '2004' },
      ],
    },
  },
  cases: {
    title: 'Proyectos propios con IA',
    visit: 'Ver proyecto',
    items: [
      {
        key: 'cotacao',
        title: 'Agente de IA que cotiza medicamentos con más de 20 proveedores y hace la compra',
        text: 'Cada noche, lee la lista de reposición de la farmacia, compara precio y condición de pago de cada proveedor y envía el pedido.',
        cv: 'Lee la lista de reposición de la farmacia, compara precios y condiciones y envía el pedido, cada noche.',
      },
      {
        key: 'boacha',
        title: 'Sitio web inmersivo con productos en 3D y captación de revendedores',
        text: 'Para Produtos Boachá: catálogo digital, pedidos de reventa y de fiestas, SEO y GEO. En línea en produtosboacha.com.br.',
        cv: 'Produtos Boachá, con SEO y GEO. En línea en produtosboacha.com.br.',
      },
      {
        key: 'voos',
        title: 'Agente de viajes que caza pasajes baratos y lleva directo a la compra',
        text: 'Sigue 28 destinos desde Ribeirão Preto, 3 veces al día, y avisa cuando baja el precio. De cero a en línea en un día.',
        cv: '28 destinos. En línea en un día.',
      },
      {
        key: 'danfe',
        title: 'API gratuita que convierte XML de NF-e en PDF con enlace público al instante',
        text: 'Sin registro, sin clave y sin costo por documento. En línea en menos de 24 horas.',
        cv: 'En línea en menos de 24 horas.',
      },
    ],
  },
  education: {
    title: 'Formación',
    items: [
      { course: 'Posgrado en Inteligencia Artificial y Computacional', school: 'UFV', year: '2026' },
      { course: 'MBA en Inteligencia Artificial, Data Science y Big Data', school: 'PUC-RS', year: '2025' },
      { course: 'Licenciatura en Sistemas de Información', school: 'UFVJM', year: '2011' },
    ],
    certsTitle: 'Certificaciones',
  },
  quotes: { title: 'Recomendaciones', keys: ['vinicius', 'fernanda', 'nayara'] },
  posts: { title: 'Blog', all: 'Ver todos los posts' },
  contact: { title: 'Conversemos', text: 'Para intercambiar ideas sobre producto, agentes de IA y proyectos digitales.' },
};

export const home: Record<Lang, HomeContent> = { pt, en, es };
