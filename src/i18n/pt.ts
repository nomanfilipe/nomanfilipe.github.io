import type { Content } from './types';

const pt: Content = {
  lang: 'pt',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead e Group Product Manager | Agentes de IA, SaaS e Dados',
    description:
      'AI Product Lead com 14+ anos em SaaS conversacional, fintech e e-commerce. Lidera agentes de IA, a parceria com a Meta e os novos canais na Octadesk (LWSA). Trajetória, resultados e currículo.',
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
      { value: '14+', label: 'anos de experiência' },
      { value: '5M+', label: 'usuários impactados' },
      { value: '40+', label: 'projetos liderados' },
    ],
    ledgerTitle: 'Alguns resultados',
    ledger: [
      { value: '+30 p.p.', label: 'na taxa de resolução de conversas com o WOZ 4', where: 'Octadesk' },
      { value: '−30%', label: 'no custo mensal do produto WOZ', where: 'Octadesk' },
      { value: '5M+', label: 'usuários no SuperApp Cartão de TODOS, criado do zero', where: 'Mais TODOS' },
      { value: 'R$ 900k', label: 'por ano economizados com ficha técnica própria feita com IA', where: 'Loja do Mecânico' },
      { value: '+316%', label: 'em avaliações de produtos por mês', where: 'Loja do Mecânico' },
    ],
  },
  experience: {
    title: 'Experiência profissional',
    items: [
      {
        role: 'Product Lead',
        company: 'Octadesk',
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
              'Concepção e liderança do WOZ 4, nova geração do motor de agentes de IA: troquei um pipeline de micro-prompts encadeados (classificador de intenção → coleta → busca → resposta) por uma arquitetura de prompt único com tool-calling nativo (busca semântica em base de conhecimento, coleta de dados, execução de tarefas automatizadas, transferência e encerramento) e memória de sessão stateful. Resultado: +30 p.p. na resolução de conversas e redução de 30% no custo mensal do produto.',
              'Assistente de IA: chat interno que atua como arquiteto de soluções conversacional, criando e otimizando agentes de IA com integrações HTTP.',
              'BYOK, multi-LLM e roteamento de LLMs por complexidade.',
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
              'Desenvolvimento de IA conversacional com PLN e IA generativa que gerou aumento de conversão em 5 p.p. (PDP → Add to Cart).',
              'Liderei a refatoração do fluxo de pagamentos do e-commerce, que resultou em +5 p.p. em cartão de crédito e redução de R$ 1,2 milhão em chargeback (2024 → 2025).',
              'Implementação de estratégia de carrinhos abandonados via WhatsApp, com conversão de 5 p.p. e aumento de receita de +400%.',
              'Martech: liderei o projeto de unificação de dados cross-channel da companhia, reduzindo os custos de marketing em 10%.',
              'Desenvolvimento de motor de crédito próprio que aumentou as vendas B2B da companhia em 30%.',
              'Desenvolvimento de ficha técnica própria com IA para classificação de produtos, extração e padronização de dados que reduziu o custo em 900k/ano com solução terceira e reduziu em 28% o tempo do processo de cadastro de produtos.',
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
        company: 'Mais TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – Mai/2023',
        groups: [
          {
            title: 'Principais entregas e resultados',
            items: [
              'Liderei o desenvolvimento do novo ecossistema tecnológico do grupo Cartão de Todos, integrado ao ERP da companhia e às unidades de negócio. Destaque para a liderança do aplicativo (Wallet SuperApp B2C – Cartão de TODOS), desenvolvido do zero, que atingiu mais de 5 milhões de usuários e 20 milhões de beneficiários. A solução foi integrada ao ERP de saúde das clínicas médicas, gerando mais de 500 mil agendamentos mensais de consultas, além da disponibilização digital de resultados de exames. A aplicação também foi conectada a diversas APIs de fornecedores estratégicos como Raia Drogasil, Ultragaz, TIM, AWIN, e a uma plataforma própria e unificada para lojistas, com sistema de cashback closed loop integrado com private label e POS vinculado à comercialização de produtos e serviços em toda a rede de parceiros.',
              'Desenvolvimento de Gateway e certificação PCI-DSS. Motor de recorrência inteligente de pagamentos, responsável por transacionar valores na casa dos 10 dígitos anuais.',
              'Desenvolvimento de motor de crédito B2C conectado a múltiplos parceiros, que ofertava crédito para pequenos procedimentos odontológicos e médicos (~10 milhões/ano).',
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
        company: 'Mais TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Set/2019 – Nov/2020',
        groups: [
          {
            title: 'Principais entregas e responsabilidades',
            items: [
              'Criação e desenvolvimento dos primeiros produtos e lançamentos da companhia, desde o desenho e ideação até o avanço de faturamento para a escala de 1 bi.',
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
        key: 'compras',
        title: 'Inteligência de Compras e Precificação',
        alt: 'Capa do case Inteligência de Compras e Precificação',
        summary:
          'Plataforma de inteligência de compras e precificação, agnóstica a ERP, distribuidor e marketplace. A IA lê o histórico de vendas e estoque, prevê a demanda, dispara a cotação para os fornecedores e ainda compara preços com os sites dos concorrentes e o Google Shopping — mais margem, menos ruptura e decisão em minutos, não em dias.',
        challenge:
          'Comprar bem é o que define a margem do varejo. Hoje a decisão é manual e no feeling: planilhas, dezenas de catálogos de distribuidores, WhatsApp com representantes e nenhuma visão de quanto o concorrente está cobrando. O resultado é capital parado em produto errado, ruptura no que mais vende e preço desalinhado com o mercado.',
        solution: 'Sistema com IA que se conecta a qualquer ERP ou fonte de dados e cobre a operação de ponta a ponta:',
        solutionItems: [
          'Previsão de demanda por produto (curva ABC, sazonalidade, giro e cobertura de estoque)',
          'Sugestão automática do pedido ideal: o que comprar, quanto e de qual fornecedor',
          'Cotação automatizada e comparação de catálogos de distribuidores, com melhor custo por unidade considerando prazo, frete e escala',
          'Comparativo de preços de venda com sites dos concorrentes e Google Shopping, com sugestão de preço para proteger margem e competitividade',
          'Alertas de ruptura, excesso de estoque e produtos próximos da validade',
        ],
        tags: ['Supply Chain', 'Automação', 'Previsão de Demanda'],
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
        name: 'Product Strategy & Discovery',
        items: [
          'OKRs', 'Jobs to Be Done (JTBD)', 'Lean Startup', 'Design Thinking', 'Value Proposition Canvas',
          'Business Model Canvas', 'User Research', 'Análise de Comportamento em Tempo Real (IA)',
          'Validação Preditiva de Hipóteses (IA)', 'Síntese Automática de Feedback (IA)', 'Prototipagem Cognitiva (IA)',
        ],
      },
      { name: 'Priorização', items: ['MoSCoW', 'RICE / ICE', 'WSJF', 'Opportunity Solution Tree', 'Kano'] },
      {
        name: 'Product Delivery',
        items: [
          'Requisitos objetivos e documentação enxuta',
          'Gestão de dependências e riscos',
          'Gestão de backlog e refinamento contínuo',
          'Planejamento e condução de sprints',
          'Feature flags, rollout gradual e validação rápida em produção',
          'Go-to-Market e lançamento de funcionalidades',
          'Métricas pós-lançamento e ciclo de feedback',
          'Treinamento e capacitação de times e áreas usuárias',
          'Criação e disponibilização de materiais de apoio (guias rápidos, FAQs, manuais de uso, vídeos curtos)',
          'Suporte ao go-to-market e alinhamento com times de operações, CX e marketing',
        ],
      },
      {
        name: 'Dados & Análise',
        items: [
          'Data Analytics | SQL | BigQuery', 'Google Analytics (GA360) | Mixpanel', 'A/B Testing | Cohort & Funnel Analysis',
          'Event Tracking & Schema Design', 'Attribution Modeling | LTV/CAC Modeling', 'Server-Side Tracking',
          'Feature Flags & Experimentation',
        ],
      },
      {
        name: 'IA & Machine Learning',
        items: [
          'Recomendação e Personalização', 'Aplicações com IA Generativa e uso avançado de prompts',
          'Descoberta e testes de ideias com IA para validar antes de construir', 'Avaliação de modelos com métricas e ética',
          'Integração da IA com sistemas e plataformas',
        ],
      },
      {
        name: 'Tecnologia & Engenharia',
        items: ['API, Webhook e Integrações', 'Segurança & Compliance (PCI-DSS, LGPD)', 'DevOps / CI-CD', 'Microsserviços e Monolito'],
      },
      {
        name: 'Gerência de Projetos',
        items: [
          'Planejamento e execução', 'Garantia de prazos, custos e qualidade', 'Liderança de equipes multifuncionais',
          'Foco em resultados tangíveis', 'Monitoramento do progresso e status report', 'Resolução de problemas e mitigação de riscos',
        ],
      },
      {
        name: 'PMO',
        items: [
          'Definição de metodologias e frameworks', 'Padronização de processos e práticas de gestão', 'Suporte e treinamento aos times',
          'Monitoramento de portfólio de projetos', 'Alinhamento com os objetivos estratégicos', 'Análise de dados e indicadores de performance',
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
