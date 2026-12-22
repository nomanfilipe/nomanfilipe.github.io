import type { Content } from './types';

const pt: Content = {
  lang: 'pt',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead | Agentes de IA e SaaS',
    description:
      'AI Product Lead e Group Product Manager com 10+ anos em SaaS, fintech, saúde e e-commerce. Agentes de IA, LLMs, RAG e pagamentos. Veja o currículo.',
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
    role: 'AI Product Lead | Group Product Manager',
    headline: 'Conecto visão, cliente e execução para entregar resultados',
    intro:
      'Trabalho na interseção entre IA agêntica e SaaS conversacional de alto volume. Hoje lidero o domínio Cross na Octadesk (LWSA): o WOZ, motor de agentes de IA, as integrações e automações, e os dados.',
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
        role: 'Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Jan/2026 – Atual',
        paragraphs: [
          'Trabalho na interseção entre IA agêntica e SaaS conversacional de alto volume, buscando soluções que equilibrem experiência do cliente, custo operacional e receita.',
          'Na Octadesk (LWSA), BSP oficial da Meta, lidero o domínio Cross: a frente de agentes de IA (WOZ, motor de agentes de IA generativa), a frente Meta e os projetos dos programas de incentivo da Meta, os novos canais (RCS e Telegram), as integrações e automações e os dados (CDP interno).',
        ],
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Concepção e liderança do WOZ 4, nova geração do motor de agentes de IA: troquei um pipeline de micro-prompts encadeados (classificador de intenção, coleta, busca e resposta) por uma arquitetura de prompt único com tool calling nativo (function calling) para busca semântica em base de conhecimento (RAG com embeddings e banco vetorial), coleta de dados, execução de tarefas automatizadas, transferência e encerramento, além de guardrails e memória de sessão stateful. Resultado: +30 p.p. na resolução de conversas e redução de 35% no custo mensal do produto.',
              'Plataforma de IA com assistente conversacional que cria, otimiza e testa multiagentes, com integrações HTTPS, MCP Client e Server, follow-up, BYOK, multi-LLM e roteamento de LLMs por complexidade.',
              'WhatsApp Payments e integração de pagamentos em outros canais, como Telegram, RCS e Instagram.',
              'API de orquestração de conversas + Meta Business Agent.',
              'CDP (Customer Data Platform) interno no contexto companhia, com motor de score e segmentação.',
              'Integração de novos canais: RCS e Telegram (disparo e conversacional).',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Liderança do domínio Cross na vertical de Inteligência Artificial: integrações e automações, novos canais e Meta.',
              'Liderança de time multidisciplinar, GTM e interface direta com Engenharia de Plataforma, Customer Success, Vendas, Marketing, Suporte e C-Level.',
              'Governança e performance de IA, com definição de métricas de qualidade de resposta, observabilidade de pipeline e política de dados (LGPD).',
            ],
          },
        ],
        tags: ['AI/ML', 'Agentes de IA', 'LLM', 'Tool calling', 'SaaS', 'Copilot', 'Automação', 'CDP', 'WhatsApp'],
      },
      {
        role: 'Group Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Out/2025',
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Desenvolvimento de IA conversacional com PLN e IA generativa que gerou aumento de conversão em 5 p.p. (da página de produto ao carrinho).',
              'Liderei a refatoração do fluxo de pagamentos do e-commerce, que resultou em +5 p.p. em cartão de crédito e redução de R$ 1,2 milhão em chargeback (de 2024 para 2025).',
              'Implementação de estratégia de carrinhos abandonados via WhatsApp, com conversão de 5 p.p. e aumento de receita de +400%.',
              'Martech: liderei o projeto de unificação de dados cross-channel da companhia, reduzindo os custos de marketing em 10%.',
              'Desenvolvimento de motor de crédito próprio que aumentou as vendas B2B da companhia em 30%.',
              'Desenvolvimento de ficha técnica própria com IA para classificação de produtos, extração e padronização de dados que reduziu em R$ 900 mil por ano o custo com solução terceira e reduziu em 28% o tempo do processo de cadastro de produtos.',
              'Implementação de review de produtos com fotos, vídeos e resumos gerados com IA que gerou aumento de 316% de avaliações/mês.',
              'Estruturação de padrão de processos e governança para projetos e produtos, com definição de investimentos e custos (CAPEX e OPEX), rituais, métricas, objetivos e comunicação.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Responsável por liderar a estratégia dos canais digitais (site, app, lojas físicas, PDV e televendas) da Loja do Mecânico, atualmente o maior e-commerce de máquinas e ferramentas do Brasil, alinhando iniciativas às metas de negócio: desde o desenvolvimento do produto e concepção até o lançamento e otimização pós-implementação.',
              'Líder de time de 14 pessoas, responsável por gerenciar Product Managers, Product Owners, UX/UI, garantindo alinhamento estratégico e execução eficaz dos roadmaps de produtos.',
              'Priorização e coordenação do desenvolvimento de soluções que otimizem a experiência do cliente, garantindo aumento de conversão e impulsionando as vendas dos produtos.',
              'Gerenciamento de todas as fases do desenvolvimento e ponto focal com áreas stakeholders de tecnologia, marketing, operações e vendas.',
              'Análise de dados de mercado, comportamento do consumidor e métricas de performance para identificar oportunidades de inovação e melhoria contínua.',
              'Deep dive no ecossistema varejista para tradução das necessidades dos clientes relacionadas à construção, configuração e customização de processos e construção do roadmap de produto, garantindo o alinhamento total entre os objetivos de negócio e as entregas. Responsável por quebrar as metas estratégicas (OKRs) em iniciativas acionáveis e KPIs.',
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
              'Implementação de estratégias de prevenção e mitigação de fraudes com destaque para redução de 52% de chargeback aprovado pela mesa (manual).',
              'Coordenação multidisciplinar para reduzir perdas e aumentar a conciliação de recebíveis, que aumentou de 50% para 84%.',
              'Redução anual de chargeback em 0,1 p.p./ano.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Liderei a consolidação e integração da área de produtos financeiros, promovendo sinergia entre equipes e processos para otimizar resultados.',
              'Desenvolvimento e implementação de estratégias eficazes para prevenção e mitigação de fraudes, garantindo a segurança e integridade das operações financeiras.',
              'Ponte entre áreas técnicas e de negócio, facilitando a comunicação e o alinhamento estratégico para maximizar o impacto das soluções implementadas.',
              'Gerenciamento do backlog e do roadmap do ERP da companhia B2B (BSeller, JV com PetLove) baseado nos riscos, objetivos do negócio e necessidades das áreas e dos usuários.',
            ],
          },
        ],
        tags: ['Product Management', 'Payments', 'Fraud Prevention', 'ERP'],
      },
      {
        role: 'Diretor de Produtos',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – Mai/2023',
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Liderei o desenvolvimento do novo ecossistema tecnológico do grupo Cartão de Todos, integrado ao ERP da companhia e às unidades de negócio. Destaque para a liderança do aplicativo (Wallet SuperApp B2C – Cartão de TODOS), desenvolvido do zero, que atingiu mais de 5 milhões de usuários e 20 milhões de beneficiários. A solução foi integrada ao ERP de saúde das clínicas médicas, gerando mais de 500 mil agendamentos mensais de consultas, além da disponibilização digital de resultados de exames. A aplicação também foi conectada a diversas APIs de fornecedores estratégicos como Raia Drogasil, Ultragaz, TIM, AWIN, e a uma plataforma própria e unificada para lojistas, com sistema de cashback closed loop integrado com private label e POS vinculado à comercialização de produtos e serviços em toda a rede de parceiros.',
              'Desenvolvimento de Gateway e certificação PCI-DSS. Motor de recorrência inteligente de pagamentos, responsável por transacionar valores na casa dos 10 dígitos anuais.',
              'Desenvolvimento de motor de crédito B2C conectado a múltiplos parceiros, que ofertava crédito para pequenos procedimentos odontológicos e médicos (~R$ 10 milhões por ano).',
              'Desenvolvimento de bancos PF e PJ (utilizando BaaS) integrados a todo o ecossistema de pagamentos.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Portais B2B e B2B2C que possibilitavam a compra de cesta de produtos e serviços aos lojistas e às BUs.',
              'Liderança estratégica de time de produto com 25 colaboradores: Product Managers, Product Owners, Analistas de Qualidade e Testes, UX, UI, UX Writer e UX Research, definindo e alinhando escopo e roadmaps dos times dentro da Business Unit.',
              'Desenvolvimento e execução da visão de portfólio de produtos, com foco em inovação, experiência do cliente e crescimento sustentável.',
              'Responsável por toda a linha de produtos digitais: App B2C (Cartão de Todos), Banco PJ e PF, Gateway e Motor de pagamentos, Portais B2B.',
              'Participação e condução das reuniões estratégicas junto ao C-Level (tecnologia, marketing, operações e vendas).',
              'Análise de dados de mercado e de comportamento do consumidor para identificar tendências e oportunidades de diferenciação competitiva.',
              'Gestão do ciclo de vida completo dos produtos, assegurando qualidade, escalabilidade e adaptação contínua às demandas do negócio.',
              'Desenvolvimento de colaboradores, promovendo cultura de alta performance e inovação.',
            ],
          },
        ],
        tags: ['Leadership', 'SuperApp', 'Gateway', 'Healthcare', 'Fintech'],
      },
      {
        role: 'Group Product Manager',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Set/2019 – Nov/2020',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Criação e desenvolvimento dos primeiros produtos e lançamentos da companhia, desde o desenho e ideação até o avanço de faturamento para a escala de R$ 1 bilhão.',
              'Contratação e liderança do time de Produto, focado na melhoria contínua da jornada do cliente e na otimização da experiência omnichannel.',
              'Definição de estratégias para personalização, fidelização e aumento da satisfação do cliente, alinhadas às tendências do mercado.',
              'Monitoramento e construção de métricas de engajamento, utilizando F4P, CSAT, NPS e feedbacks para direcionar melhorias e inovações nos produtos.',
              'Promoção de cultura centrada no cliente dentro das equipes, incentivando decisões baseadas em dados e insights qualitativos e quantitativos.',
            ],
          },
        ],
        tags: ['Startup', '0 to 1', 'Product Discovery', 'Growth'],
      },
      {
        role: 'Product Manager',
        company: 'Cartão de Todos',
        location: 'Ribeirão Preto – SP',
        period: 'Fev/2019 – Set/2019',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Definição da visão de produto/projeto e alinhamento com as necessidades dos clientes e objetivos estratégicos.',
              'Gerenciamento e priorização do backlog, refinando requisitos junto às equipes de desenvolvimento e design.',
              'Ponto focal entre stakeholders e times, liderando o alinhamento de expectativas.',
              'Condução de discovery de produto, lean inception e apoio em decisões estratégicas de negócio.',
              'Garantia de critérios de qualidade, valor de negócio e satisfação do usuário no produto.',
              'Apoio nos processos de adoção e implantação das soluções junto aos clientes.',
            ],
          },
        ],
        tags: ['Product Management', 'Backlog', 'Discovery', 'Stakeholder Management'],
      },
      {
        role: 'Gerente de Projetos de Tecnologia',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Abr/2014 – Dez/2018',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Gerenciamento e execução integral de projetos de tecnologia, assegurando o cumprimento dos prazos, orçamento e qualidade estabelecidos.',
              'Projetos conduzidos para os segmentos industrial, alimentos, gás, segurança e saúde, para clientes como PifPaf, Promed e Gasox.',
              'Estabelecimento de todo o escopo do projeto, identificação de riscos e elaboração de estratégias para mitigá-los, garantindo a continuidade e o sucesso das entregas.',
              'Alinhamento constante de expectativas com os clientes, follow-ups dos projetos e gerenciamento do relacionamento.',
              'Implementação de otimização de fluxos e criação de módulos personalizados atendendo aos requisitos específicos de cada cliente.',
              'Validação, homologação e entrega das features diante do cronograma, com testes e validações das soluções propostas vs. entregues.',
            ],
          },
        ],
        tags: ['Project Management', 'B2B', 'Healthcare', 'CRM', 'Portais B2B2C', 'Industrial'],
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
        period: 'Ago/2025 – Atual',
        status: 'Em andamento',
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
          'IA conversacional (Conversational AI)',
          'RAG (Retrieval-Augmented Generation)',
          'Embeddings',
          'Bancos vetoriais (Vector Databases)',
          'Busca semântica',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol)',
          'Engenharia de prompt (Prompt Engineering)',
          'Engenharia de contexto (Context Engineering)',
          'Avaliação de agentes e modelos (evals)',
          'Guardrails',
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
    text: 'Estou aberto a novas oportunidades e conversas sobre produtos e projetos digitais.',
    email: 'E-mail',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
  },
  footer: { rights: 'Todos os direitos reservados.', rss: 'RSS do blog' },
};

export default pt;
