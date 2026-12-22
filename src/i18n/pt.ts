import type { Content } from './types';

const pt: Content = {
  lang: 'pt',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead | Agentes de IA e SaaS',
    description:
      'AI Product Lead e Head de Produto com 10+ anos em SaaS, fintech, saúde e e-commerce. Agentes de IA, LLMs, RAG e pagamentos. Veja o currículo.',
  },
  nav: {
    experience: 'Experiência',
    education: 'Formação',
    cases: 'AI Cases',
    skills: 'Skills',
    testimonials: 'Depoimentos',
    blog: 'Blog',
    contact: 'Contato',
  },
  ui: {
    menu: 'Menu',
    close: 'Fechar',
    theme: 'Alternar tema claro/escuro',
    language: 'Idioma',
    showMore: 'Ver responsabilidades',
    showLess: 'Ocultar responsabilidades',
    skip: 'Pular para o conteúdo',
  },
  hero: {
    role: 'AI Product Lead | Head de Produto',
    headline: 'Conecto visão, cliente e execução para entregar resultados',
    intro:
      'Trabalho na interseção entre IA agêntica e SaaS conversacional de alto volume. Hoje lidero o domínio Cross na Octadesk (LWSA): IA, integrações e automações, Meta e canais.',
    cv: 'Baixar CV',
    cases: 'Ver AI Cases',
    blog: 'Ler o blog',
    stats: [
      { value: '10+', label: 'anos de experiência' },
      { value: '5M+', label: 'usuários impactados' },
      { value: '40+', label: 'projetos liderados' },
    ],
    ledgerTitle: 'Alguns resultados',
    ledger: [
      { value: '+30 p.p.', label: 'na taxa de resolução de conversas com o WOZ 4', where: 'Octadesk' },
      { value: '−35%', label: 'no custo mensal do produto WOZ', where: 'Octadesk' },
      { value: '5M+', label: 'usuários no SuperApp Cartão de TODOS, criado do zero', where: 'Mais TODOS' },
      { value: 'R$ 900 mil', label: 'por ano economizados com ficha técnica própria feita com IA', where: 'Loja do Mecânico' },
      { value: '+316%', label: 'em avaliações de produtos por mês', where: 'Loja do Mecânico' },
    ],
  },
  experience: {
    title: 'Experiência profissional',
    items: [
      {
        role: 'AI Domain Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Set/2026 – Atual',
        paragraphs: [
          'SaaS B2B de atendimento conversacional e BSP oficial da Meta. Desde setembro, com escopo ampliado, lidero todo o domínio Cross: além de Inteligência Artificial (WOZ), integrações e automações, os pods Meta e Canais.',
        ],
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Liderei a criação da plataforma de IA com assistente conversacional que cria, otimiza e testa multiagentes, com integrações HTTPS, MCP Client e Server, follow-up, BYOK, multi-LLM e roteamento de LLMs por complexidade.',
              'Conduzo a evolução contínua do motor de IA com reranking e busca híbrida, fine-tuning, testes A/B de prompts e modelos e human-in-the-loop (revisão humana).',
              'Desenvolvi a análise de conversas com IA (conversation analytics): mineração de todas as conversas, clusterização por tema, classificação em categorias e subcategorias e destaque das que precisam de atenção. No encerramento ou no transbordo, gera resumo com motivo do contato, análise de sentimento e próximos passos, usado como memória do agente na interação seguinte do cliente.',
              'Entreguei, no pod Meta, a Conversation Orchestration API (orquestração de conversas) e o WhatsApp Payments (pagamento dentro da conversa), que renderam US$ 100 mil em incentivo da Meta. Também lidero o projeto do Meta Business Agent.',
              'Lancei novos canais na plataforma omnichannel: RCS e Telegram, com disparo e atendimento conversacional.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Defino visão, estratégia de produto e roadmap do domínio Cross: IA, integrações e automações, Meta e canais.',
              'Lidero pods multidisciplinares de produto, design e engenharia, com go-to-market (GTM) e gestão de stakeholders em Engenharia de Plataforma, Customer Success, Vendas, Marketing, Suporte e C-Level.',
              'Estruturo a governança de IA: métricas de qualidade, observabilidade de LLMs e política de dados em conformidade com a LGPD.',
            ],
          },
        ],
        tags: ['AI/ML', 'Agentes de IA', 'LLM', 'MCP', 'SaaS', 'Integrações', 'Automação', 'WhatsApp'],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Jan/2026 – Ago/2026',
        paragraphs: [
          'Liderei a squad de Inteligência Artificial, Integrações e Automações, responsável pelo WOZ, motor de agentes de IA.',
        ],
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Concebi e liderei o WOZ 4, nova geração do motor de agentes de IA com LLMs: substituí uma cadeia de micro-prompts (classificador de intenção, coleta, busca e resposta) por uma arquitetura de prompt único com tool calling nativo (function calling), RAG com embeddings e banco vetorial, guardrails e memória de sessão stateful. Resultado: +30 p.p. na taxa de resolução de conversas e redução de 35% no custo mensal do produto.',
              'Evoluí as tarefas automatizadas, em que o agente coleta dados na conversa e consulta sistemas externos via API.',
              'Liderei a construção do CDP (Customer Data Platform) interno, com motor de score e segmentação de clientes.',
            ],
          },
        ],
        tags: ['AI/ML', 'Agentes de IA', 'LLM', 'RAG', 'Tool calling', 'CDP'],
      },
      {
        role: 'Head de Produto (Group Product Manager)',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Out/2025',
        paragraphs: [
          'Maior e-commerce de máquinas e ferramentas do Brasil, com operação omnichannel: site, app, lojas físicas, PDV e televendas. Assumi a posição após cinco meses como Product Manager.',
        ],
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Lancei assistente de IA conversacional com PLN (NLP) e IA generativa: +5 p.p. de conversão da página de produto ao carrinho.',
              'Liderei a refatoração do fluxo de pagamentos do e-commerce: +5 p.p. em cartão de crédito e redução de R$ 1,2 milhão em chargeback (de 2024 para 2025).',
              'Implementei a recuperação de carrinhos abandonados via WhatsApp (CRM): 5 p.p. de conversão e +400% de receita.',
              'Criei ficha técnica com IA que classifica produtos, extrai e padroniza os dados do catálogo: economia de R$ 900 mil por ano com solução terceira e 28% menos tempo de cadastro.',
              'Desenvolvi motor de crédito próprio que aumentou em 30% as vendas B2B.',
              'Lancei avaliações de produtos com fotos, vídeos e resumos gerados por IA: +316% de avaliações por mês.',
              'Liderei o projeto de Martech que unificou os dados cross-channel da companhia: −10% nos custos de marketing.',
              'Estruturei a governança de projetos e produtos: processos, rituais, métricas, objetivos e gestão de investimentos (CAPEX e OPEX).',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Defini a estratégia de produto e o roadmap dos canais digitais, da concepção ao lançamento e à otimização contínua, alinhados às metas de negócio.',
              'Liderei time de 14 pessoas (Product Managers, Product Owners e UX/UI Designers), com gestão de pessoas e execução dos roadmaps.',
              'Traduzi as necessidades dos clientes do varejo em roadmap e desdobrei metas estratégicas (OKRs) em iniciativas e KPIs, priorizados por impacto em conversão, vendas e experiência do cliente.',
              'Conduzi product discovery com dados de mercado, comportamento do consumidor e métricas de performance para identificar oportunidades de inovação.',
              'Fiz a gestão de stakeholders de tecnologia, marketing, operações e vendas em todo o ciclo de desenvolvimento.',
            ],
          },
        ],
        tags: ['Product Strategy', 'E-commerce', 'IA/ML', 'Payments', 'Martech'],
      },
      {
        role: 'Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Out/2023 – Mar/2024',
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Implementei a estratégia de prevenção e mitigação de fraudes (antifraude): redução de 52% no chargeback aprovado pela mesa manual.',
              'Coordenei times multidisciplinares para reduzir perdas e elevar a conciliação de recebíveis de 50% para 84%.',
              'Reduzi o chargeback em 0,1 p.p. ao ano.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Liderei a consolidação e a integração da área de produtos financeiros, unindo pagamentos, processos e equipes.',
              'Gerenciei o backlog e o roadmap do ERP B2B da companhia (BSeller, JV com PetLove), priorizados por risco, objetivos de negócio e necessidades dos usuários.',
              'Atuei como ponte entre tecnologia e negócio, com gestão de stakeholders e alinhamento estratégico.',
            ],
          },
        ],
        tags: ['Product Management', 'Payments', 'Fraud Prevention', 'ERP'],
      },
      {
        role: 'CPO (Diretor de Produtos)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – Mai/2023',
        paragraphs: [
          'Startup de tecnologia do Grupo Cartão de TODOS. Cheguei a CPO (Chief Product Officer) em menos de dois anos no grupo, depois de atuar como Product Manager e Head de Produto, e respondi por toda a linha de produtos digitais.',
        ],
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Liderei a criação do SuperApp Cartão de TODOS (wallet B2C), do zero a mais de 5 milhões de usuários e 20 milhões de beneficiários, no novo ecossistema tecnológico do grupo, integrado ao ERP e às unidades de negócio.',
              'Integrei o app ao ERP de saúde das clínicas médicas: mais de 500 mil agendamentos de consultas por mês e resultados de exames digitais.',
              'Conectei a plataforma por APIs a parceiros como Raia Drogasil, Ultragaz, TIM e AWIN e criei a plataforma de lojistas, com cashback closed loop, private label e POS em toda a rede.',
              'Desenvolvi gateway de pagamentos com certificação PCI-DSS e motor de recorrência inteligente, que transaciona valores na casa dos 10 dígitos por ano.',
              'Desenvolvi motor de crédito B2C conectado a múltiplos parceiros para procedimentos médicos e odontológicos (~R$ 10 milhões por ano).',
              'Desenvolvi bancos digitais PF e PJ via BaaS (Banking as a Service), integrados ao ecossistema de pagamentos.',
              'Entreguei portais B2B e B2B2C para a compra de produtos e serviços por lojistas e unidades de negócio.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Estruturei e liderei a área de produto, com 25 pessoas (Product Managers, Product Owners, QA, UX, UI, UX Writing e UX Research), com desenvolvimento de talentos e cultura de alta performance.',
              'Defini visão, estratégia e roadmap do portfólio de produtos digitais: app B2C, bancos PF e PJ, gateway, motor de pagamentos e portais B2B.',
              'Conduzi reuniões estratégicas de C-Level com tecnologia, marketing, operações e vendas.',
              'Gerenciei o ciclo de vida completo dos produtos, com análise de mercado e de comportamento do consumidor para identificar tendências e oportunidades de diferenciação.',
            ],
          },
        ],
        tags: ['Leadership', 'SuperApp', 'Gateway', 'Healthcare', 'Fintech'],
      },
      {
        role: 'Head de Produto (Group Product Manager)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Set/2019 – Nov/2020',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Fiz o 0 a 1 da startup: criei e lancei os primeiros produtos, da ideação ao mercado, base do crescimento de zero a 7 dígitos de faturamento em 2 anos.',
              'Contratei e liderei o time de produto e estruturei a esteira de discovery e delivery, com foco na jornada do cliente e na experiência omnichannel.',
              'Defini estratégias de personalização, fidelização e satisfação do cliente (Customer Experience).',
              'Implantei métricas de engajamento e satisfação (F4P, CSAT e NPS) para orientar a melhoria contínua.',
              'Promovi cultura centrada no cliente e decisões data-driven, com insights qualitativos e quantitativos.',
            ],
          },
        ],
        tags: ['Startup', '0 to 1', 'Product Discovery', 'Growth'],
      },
      {
        role: 'Product Manager',
        company: 'Cartão de TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Fev/2019 – Set/2019',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Defini a visão de produto, alinhada às necessidades dos clientes e aos objetivos estratégicos.',
              'Gerenciei e priorizei o backlog, com refinamento de requisitos junto aos times de desenvolvimento e design.',
              'Conduzi product discovery e lean inception para apoiar decisões estratégicas de negócio.',
              'Fiz a gestão de stakeholders e o alinhamento de expectativas entre negócio e times ágeis.',
              'Garanti critérios de qualidade, valor de negócio e satisfação do usuário, da entrega à adoção pelos clientes.',
            ],
          },
        ],
        tags: ['Product Management', 'Backlog', 'Discovery', 'Stakeholder Management'],
      },
      {
        role: 'Gerente de Projetos de Tecnologia',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2016 – Dez/2018',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Gerenciei projetos de tecnologia de ponta a ponta, com cumprimento de prazo, orçamento e qualidade.',
              'Atendi os segmentos industrial, alimentos, gás, segurança e saúde, com clientes como PifPaf, Promed e Gasox.',
              'Defini escopo, cronograma e gestão de riscos, com planos de mitigação.',
              'Conduzi a gestão de stakeholders e o relacionamento com os clientes.',
            ],
          },
        ],
        tags: ['Project Management', 'B2B', 'Healthcare', 'CRM', 'Portais B2B2C', 'Industrial'],
      },
      {
        role: 'Analista de Sistemas',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2015 – Dez/2015',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Fiz a análise de sistemas, otimizei fluxos e desenhei módulos de software personalizados para cada cliente.',
              'Coordenei testes, homologação e entrega das funcionalidades dentro do cronograma.',
            ],
          },
        ],
        tags: ['Análise de Sistemas', 'Testes', 'Homologação'],
      },
      {
        role: 'Analista de Requisitos',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Abr/2014 – Dez/2014',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Levantei as necessidades dos clientes e transformei em requisitos e escopo para o time de desenvolvimento.',
            ],
          },
        ],
        tags: ['Requisitos', 'Escopo', 'B2B'],
      },
    ],
  },
  education: {
    title: 'Educação, cursos e certificações',
    academicTitle: 'Formação acadêmica',
    academic: [
      {
        course: 'Pós-graduação em Inteligência Artificial e Computacional',
        school: 'Universidade Federal de Viçosa (UFV)',
        period: 'Ago/2025 – Set/2026',
        status: 'Concluído',
      },
      {
        course: 'MBA em Inteligência Artificial, Data Science e Big Data',
        school: 'Pontifícia Universidade Católica do RS (PUC-RS)',
        period: 'Ago/2024 – Jul/2025',
        status: 'Concluído',
      },
      {
        course: 'Graduação em Sistemas de Informação',
        school: 'Universidade Federal dos Vales do Jequitinhonha e Mucuri (UFVJM)',
        period: 'Jul/2006 – Jul/2011',
        status: 'Concluído',
      },
    ],
    certsTitle: 'Certificações',
    coursesTitle: 'Cursos especializados',
    courses: [
      'Gerenciamento de Projetos Competitivos – SUNY (EUA, NY)',
      'Liderança e Estratégia de Negócios – TERA',
      'Product Strategy – TERA',
      'IA em Negócios Digitais – TERA',
      'SQL para Product Managers – TRYBE',
      'Product Discovery – PM3',
      'Product Management – PM3',
      'JIRA com IA – YesAgile',
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'Intermediário avançado (leitura técnica fluente)' },
      { name: 'Espanhol', level: 'Intermediário' },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Aqui compartilho projetos, experimentos e aprendizados com IA.',
    challenge: 'Desafio',
    solution: 'Solução',
    results: 'Resultados',
    visit: 'Acessar site',
    items: [
      {
        key: 'cotacao',
        title: 'Agente de cotação e compras para farmácias',
        alt: 'Comparativo de preços por fornecedor montado pelo agente de cotação',
        summary:
          'Agente de IA que lê a lista de reposição da farmácia, entra nos sistemas de pedido de mais de 20 fornecedores, consulta o preço de cada medicamento, monta um comparativo lado a lado e faz o pedido. Roda toda noite, da cotação à compra.',
        challenge:
          'Comprar bem define a margem da farmácia, mas cotar e comprar é manual: cada fornecedor tem um portal ou programa de pedido diferente, com login, catálogo e condição de pagamento próprios. Comparar item a item, fornecedor por fornecedor, é um trabalho lento e repetitivo.',
        solution: 'Agente de IA autônomo que cuida da compra de ponta a ponta:',
        solutionItems: [
          'Lê a lista do que precisa ser comprado direto da tela de reposição do sistema de gestão de compras',
          'Navega nos portais de pedido e em programas instalados no computador, como um comprador faria',
          'Consulta o preço de cada medicamento em mais de 20 fornecedores, com a condição de pagamento de cada um',
          'Monta um relatório com uma coluna de preço por fornecedor e salva em pasta compartilhada',
          'Faz o pedido no sistema do fornecedor',
          'Roda todos os dias à noite',
        ],
        tags: ['Agentes de IA', 'Automação de navegador', 'Computer use', 'Compras', 'Varejo farmacêutico'],
      },
      {
        key: 'voos',
        title: 'Monitor de voos saindo de Ribeirão Preto',
        alt: 'Painel do monitor de voos saindo de Ribeirão Preto',
        summary:
          'Painel que acompanha, 3 vezes por dia, os preços das passagens saindo de Ribeirão Preto (RAO) para 28 destinos no Brasil, com calendário dos períodos de viagem e avisos de queda de preço.',
        link: 'https://voos.filipenoman.com.br/',
        challenge:
          'Achar passagem barata saindo de um aeroporto regional exige pesquisar destino por destino e data por data no Google Voos, todos os dias, sem histórico para saber se o preço está bom.',
        solution:
          'Coletor em Python que usa a busca Explorar do Google Voos, guarda o histórico de preços por destino e data e publica um painel com o menor preço de cada destino nas janelas de 7, 15 e 30 dias, calendários dos períodos em foco e avisos quando o preço cai.',
        results: [
          'Do zero ao ar em um dia, construído com apoio de IA',
          '28 destinos e os próximos 30 dias conferidos 3 vezes por dia',
          'Roda de graça no GitHub Actions e no GitHub Pages, sem servidor',
          'Painel no próprio domínio: voos.filipenoman.com.br',
        ],
        tags: ['Python', 'GitHub Actions', 'GitHub Pages', 'Google Voos', 'Automação', 'Dados'],
      },
      {
        key: 'danfe',
        title: 'XML de NF-e em PDF com URL pública',
        alt: 'Capa do case XML de NF-e em PDF com URL pública',
        summary:
          'Ferramenta gratuita e API pública que converte XML de NF-e em PDF do DANFE com URL pública — sem cadastro, sem chave de API e sem custo por documento.',
        link: 'https://danfe-magic-maker.lovable.app/',
        challenge:
          'Endpoints da VTEX e de diversas plataformas, ERPs etc. retornam apenas o XML da NF-e, sem PDF do DANFE e sem URL pública para enviar ao cliente final. Hoje o mercado resolve isso com serviços pagos (MeuDanfe API, Focus NFe, NFe.io, WebmaniaBR) que cobram de R$ 0,03 a R$ 0,30 por documento e ainda exigem autenticação, billing e gestão de chaves. Para operações com alto volume isso vira custo recorrente relevante; para devs e pequenas operações vira fricção desnecessária.',
        solution:
          'Serviço gratuito + API pública aberta (sem autenticação). O usuário cola o XML ou faz upload do .xml e recebe na hora o PDF do DANFE hospedado com URL pública estável, pronta para compartilhar. Ou basta um POST com o XML no body para o endpoint público e a resposta devolve a URL do PDF — integrável em minutos, com parsing de NF-e e renderização do DANFE 100% server-side.',
        results: [
          'MVP entregue e publicado em menos de 24h',
          'API pública aberta, sem chave e sem custo por documento',
          'URL pública do PDF pronta para anexar em qualquer lugar',
          'Alternativa gratuita a serviços que cobram pela geração',
        ],
        tags: ['SaaS', 'API Pública', 'NF-e', 'DANFE', 'VTEX', 'E-commerce', 'Lovable Cloud', 'Edge Functions', 'Open Tool'],
      },
      {
        key: 'retiro',
        title: 'Retiro Mariah 2026',
        alt: 'Capa do case Retiro Mariah 2026',
        summary:
          'Implementação de one page de evento + administrador. Landing page completa para evento religioso com venda de ingressos online.',
        link: 'https://retiromariah.com.br/',
        challenge:
          'Criar o site de um retiro espiritual que transmitisse credibilidade e facilitasse a venda de ingressos online, a administração dos pagamentos, o controle e o disparo de e-mails customizados.',
        solution:
          'Desenvolvimento de landing page responsiva com integração ao gateway de pagamento (Mercado Pago) e design alinhado à identidade do evento. Construído com React, TypeScript e Tailwind CSS.',
        results: [
          'Site publicado e funcional em menos de 48 horas',
          'Design responsivo otimizado para mobile e desktop',
          'Integração com sistema de pagamento para venda de ingressos',
          'Admin completo com gestão de ingressos, pagamentos e envio de e-mails',
        ],
        tags: ['One Page', 'Administrador Interno', 'UI/UX', 'Mercado Pago', 'Gestão de Ingressos', 'Gestão de Pagamentos', 'Gestão de E-mails Personalizados'],
      },
    ],
  },
  skills: {
    title: 'Skills e competências',
    groups: [
      {
        name: 'Inteligência artificial e agentes',
        items: [
          'IA generativa (GenAI)',
          'LLMs (Large Language Models)',
          'Agentes de IA (AI Agents)',
          'IA agêntica (Agentic AI)',
          'Multiagentes',
          'Orquestração de agentes (Agent Orchestration)',
          'Workflows agênticos (Agentic Workflows)',
          'Automação de processos (Workflow Automation)',
          'Plataformas no-code e low-code',
          'IA conversacional (Conversational AI)',
          'Análise de conversas com IA (Conversation Analytics)',
          'Análise de sentimento',
          'Clusterização e classificação de texto',
          'Sumarização com IA',
          'Memória de agentes',
          'RAG (Retrieval-Augmented Generation)',
          'Embeddings',
          'Bancos vetoriais (Vector Databases)',
          'Busca semântica',
          'Busca híbrida (Hybrid Search)',
          'Reranking',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol) Client e Server',
          'Engenharia de prompt (Prompt Engineering)',
          'Engenharia de contexto (Context Engineering)',
          'Avaliação de agentes e modelos (evals)',
          'Testes A/B de prompts e modelos',
          'Guardrails',
          'Human-in-the-loop (revisão humana)',
          'Fine-tuning',
          'Observabilidade de LLMs',
          'Multi-LLM e roteamento de modelos',
          'Otimização de custo de inferência',
          'Governança de IA',
          'Machine Learning',
          'PLN (NLP)',
          'Recomendação e personalização',
          'Prototipagem rápida com IA',
        ],
      },
      {
        name: 'Gestão de produto',
        items: [
          'Product Management',
          'Estratégia de produto (Product Strategy)',
          'Product Discovery',
          'Product Delivery',
          'Roadmap de produto',
          'Gestão de portfólio',
          'OKRs e KPIs',
          'Go-to-Market (GTM)',
          'Backlog e user stories',
          'Priorização (RICE, ICE, MoSCoW, WSJF, Kano)',
          'Opportunity Solution Tree',
          'Jobs to Be Done (JTBD)',
          'User Research',
          'Design Thinking',
          'Lean Startup',
          'Lean Inception',
          'Value Proposition Canvas',
          'Business Model Canvas',
          'Feature flags e rollout gradual',
        ],
      },
      {
        name: 'Dados e growth',
        items: [
          'SQL',
          'BigQuery',
          'Product Analytics',
          'Testes A/B e experimentação',
          'Análise de funil e coorte',
          'Event tracking',
          'LTV e CAC',
          'Modelagem de atribuição',
          'Server-side tracking',
          'CDP (Customer Data Platform)',
          'CRM e Martech',
          'NPS e CSAT',
        ],
      },
      {
        name: 'Domínios de negócio',
        items: [
          'SaaS B2B',
          'WhatsApp Business Platform',
          'Meta Business Agent',
          'RCS e Telegram',
          'Fintech',
          'Pagamentos e gateway (PCI-DSS)',
          'Pagamentos conversacionais',
          'Crédito',
          'Antifraude e chargeback',
          'BaaS (Banking as a Service)',
          'Cashback e fidelidade',
          'E-commerce e varejo omnichannel',
          'Saúde',
          'SuperApp',
          'B2B, B2C e B2B2C',
        ],
      },
      {
        name: 'Tecnologia',
        items: [
          'APIs REST',
          'Webhooks',
          'Integrações de sistemas',
          'Arquitetura de eventos',
          'Microsserviços',
          'DevOps e CI/CD',
          'Segurança da informação (ISO/IEC 27001)',
          'LGPD',
        ],
      },
      {
        name: 'Liderança e gestão',
        items: [
          'Liderança de times multidisciplinares',
          'Gestão de pessoas',
          'Contratação e desenvolvimento de talentos',
          'Gestão de stakeholders e C-Level',
          'Gestão de projetos e PMO',
          'Gestão de riscos e dependências',
          'Gestão de CAPEX e OPEX',
          'Métodos ágeis (Scrum, Kanban, SAFe)',
          'Flight Levels',
        ],
      },
    ],
    toolsTitle: 'Ferramentas & tecnologias',
  },
  testimonials: {
    title: 'O que dizem sobre mim',
    intro: 'Recomendações de profissionais com quem tive o prazer de trabalhar.',
    items: [
      {
        key: 'nayara',
        quote:
          'O Filipe exerce sua liderança de forma ética, espontânea e cativante, dedicando atenção e cuidados a seus colaboradores. Em sua expertise, é capaz de traçar estratégias de longo prazo, assim como fazer entregas rápidas de resultado. Tive a alegria de ter integrado mais de uma das equipes que ele liderou, o que me possibilitou aprender muito.',
        name: 'Nayara Ribeiro',
        role: 'Product Manager | Product Owner',
      },
      {
        key: 'marilia',
        quote:
          'Tive a oportunidade de trabalhar com o Luiz Filipe durante um período muito importante da minha trajetória profissional. Como líder, o Filipe tem uma capacidade única de desenvolver as pessoas. Ele conduz o time com clareza, paciência e propósito, sempre incentivando o estudo e a busca por conhecimento.',
        name: 'Marilia Soares',
        role: 'Product Owner | Pagamentos & Automação',
      },
      {
        key: 'vinicius',
        quote:
          'Tive a oportunidade de trabalhar e conhecer suas habilidades excepcionais. Fiquei impressionado com sua criatividade, responsabilidade e habilidades de liderança, tornando-o um dos melhores líderes com quem já tive contato. Ele é capaz de pensar fora da caixa e encontrar soluções inovadoras.',
        name: 'Vinicius Alencar',
        role: 'Tech Manager | Software Developer',
      },
      {
        key: 'fernanda',
        quote:
          'Tive o privilégio de ser liderada pelo Filipe e posso afirmar que ele é uma liderança exemplar. Além de um conhecimento técnico indiscutível em Produto, ele possui carisma e responsabilidade enormes na condução do time. Com ele, aprendi lições valiosas sobre estratégia e liderança que levarei para a vida. Sob sua gestão, ele estruturou a nossa área do zero, transformando processos em uma esteira ágil e de alta qualidade. Ele é o tipo de gestor que inspira pelo exemplo, desenvolve talentos e entrega resultados fora da curva.',
        name: 'Fernanda Queiroz',
        role: 'UX/UI Lead | AI Design Lead',
      },
    ],
  },
  blog: {
    title: 'Blog',
    intro: 'Novidades, aprendizados e bastidores de produto e IA.',
    empty: 'O primeiro post sai em breve. Enquanto isso, me acompanhe no LinkedIn.',
    all: 'Ver todos os posts',
    follow: 'Seguir no LinkedIn',
  },
  contact: {
    title: 'Vamos conversar?',
    text: 'Gosto de trocar ideias sobre produto, agentes de IA e projetos digitais. Me chame por onde preferir.',
    email: 'E-mail',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
  },
  footer: { rights: 'Todos os direitos reservados.', rss: 'RSS do blog' },
};

export default pt;
