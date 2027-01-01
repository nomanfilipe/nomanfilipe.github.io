import type { Content } from './types';

const pt: Content = {
  lang: 'pt',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead e Head de Produto',
    description:
      'Mais de 10 anos liderando produto em SaaS, fintech, saúde e e-commerce. Agentes de IA, IA generativa, LLMs, RAG e pagamentos. Veja o currículo.',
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
        paragraphs: ['Lidero o domínio Cross, com quatro pods: Inteligência Artificial (WOZ), integrações e automações, Meta e canais. Respondo por visão, estratégia de produto, roadmap e go-to-market (GTM) em um SaaS B2B de atendimento conversacional, BSP oficial da Meta.'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Entreguei a Conversation Orchestration API (orquestração de conversas) e o WhatsApp Payments (pagamento dentro da conversa), que renderam **US$ 100 mil** em incentivo da Meta.',
              'Liderei o desenvolvimento da plataforma de IA: assistente conversacional que cria, otimiza e testa multiagentes, com multi-LLM, roteamento de modelos por complexidade, follow-up e governança de IA com métricas de qualidade, observabilidade e LGPD.',
              'Desenvolvi a análise de conversas com IA (conversation analytics): agrupa por tema (clusterização), classifica e identifica o sentimento do cliente. O resumo, com motivo do contato e próximos passos, vira memória do agente na interação seguinte.',
              'Liderei a implementação do RCS e do Telegram na plataforma omnichannel, com disparo e atendimento conversacional.',
              'Evoluo o motor de IA com reranking e busca híbrida, fine-tuning, testes A/B de prompts e modelos e human-in-the-loop.',
            ],
          },
        ],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Jan/2026 – Ago/2026',
        paragraphs: ['Liderei a squad de Inteligência Artificial, Integrações e Automações, responsável pelo WOZ, motor de agentes de IA generativa, e desenvolvi quatro agentes de IA em produção.'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'WOZ 4: concebi a nova geração do motor, trocando um pipeline de micro-prompts encadeados (classificação de intenção, coleta, busca e resposta) por prompt único, tool calling nativo (function calling), RAG com embeddings e banco vetorial, engenharia de contexto, guardrails e memória de sessão. **+30 p.p.** na taxa de resolução e redução de **35%** no custo mensal do produto.',
              'Agente SDR para o segmento educacional: do lead da campanha na Meta à inscrição no vestibular, com pré-qualificação, follow-up e retorno da conversão pela Conversions API. **+19%** de inscrições e média de **1.000 atendimentos por dia**.',
              'Agente de pós-venda para varejo, integrado à VTEX: segunda via de boleto, nota fiscal, status do pagamento, rastreio e abertura de tickets a partir do pedido. NPS **+85** e **+50%** de resolução E2E (ponta a ponta).',
              'Agente de compras para varejo: concierge que recomenda produtos conforme o pedido do cliente e monta o carrinho com as escolhas e quantidades.',
              'Agente SDR de pré-qualificação de leads, integrado ao HubSpot: registra a oportunidade no CRM, busca horários, faz o agendamento e entrega um resumo estruturado ao consultor.',
              'Tarefas automatizadas: evoluí a funcionalidade para que o agente identifique intenções, colete dados na conversa e se integre a qualquer sistema externo via API.',
              'CDP: entreguei o Customer Data Platform interno, com motor de score.',
            ],
          },
        ],
      },
      {
        role: 'Head de Produto',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Out/2025',
        paragraphs: ['Respondi pela estratégia de produto dos canais digitais e omnichannel (e-commerce, app, lojas físicas, PDV e televendas) do maior e-commerce de máquinas e ferramentas do Brasil. Liderei **14 pessoas** (PMs, POs e UX/UI Designers), com roadmap guiado por OKRs e gestão de CAPEX e OPEX.'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'CRM no WhatsApp: liderei a recuperação de carrinhos abandonados, com **5 p.p.** de conversão e **+400%** de receita.',
              'Crédito B2B: liderei o desenvolvimento do motor de crédito próprio, que aumentou as vendas B2B em **30%**.',
              'Pagamentos: liderei a refatoração do fluxo de pagamentos do e-commerce, com **+5 p.p.** em cartão de crédito e **R$ 1,2 milhão** a menos em chargeback.',
              'Catálogo com IA: liderei a criação da ficha técnica que classifica produtos, extrai e padroniza dados, com **R$ 900 mil por ano** de economia e **28%** menos tempo de cadastro.',
              'IA conversacional: liderei o lançamento do assistente com PLN (NLP) e IA generativa na página de produto, com **+5 p.p.** de conversão para o carrinho.',
              'Avaliações com IA: liderei reviews com fotos, vídeos e resumos gerados por IA, com **+316%** de avaliações por mês.',
              'Martech: liderei a unificação dos dados cross-channel, com redução de **10%** nos custos de marketing.',
            ],
          },
        ],
      },
      {
        role: 'Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Out/2023 – Mar/2024',
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Antifraude: liderei a prevenção a fraudes, com redução de **52%** no chargeback aprovado pela mesa manual e de **0,1 p.p.** no chargeback anual.',
              'Conciliação: liderei os times que elevaram a conciliação de recebíveis de **50% para 84%**.',
              'Consolidei a área de produtos financeiros, unindo pagamentos, processos e equipes, e conduzi o roadmap do ERP B2B da companhia (BSeller).',
            ],
          },
        ],
      },
      {
        role: 'CPO (Diretor de Produtos)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – Mai/2023',
        paragraphs: ['Dirigi o portfólio digital da Mais TODOS, muito ligado ao Cartão de TODOS e em intersecção com as outras unidades de negócio do grupo. Cheguei a CPO (Chief Product Officer) em menos de dois anos e montei a área de produto do zero, com **25 pessoas** (PMs, POs, QA, UX, UI, UX Writing e UX Research).'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'SuperApp: liderei a criação da wallet B2C Cartão de TODOS, do zero a **5 milhões de usuários**, integrada ao ERP de saúde, com mais de **500 mil** consultas agendadas por mês, resultados de exames, recuperação de mais de **R$ 200 mil** por mês em mensalidades dentro do app e uma base de **20 milhões** de beneficiários.',
              'Pagamentos: liderei a criação do gateway de pagamentos do zero, com certificação PCI-DSS, e do motor de recorrência de assinaturas, que transaciona **10 dígitos por ano**.',
              'Cashback e fidelidade: liderei a plataforma de lojistas, com cashback closed loop (mais de **R$ 2 milhões** de cashback gerado por mês), private label e POS, conectada por APIs a parceiros como Raia Drogasil, Ultragaz e TIM.',
              'Crédito e banking: liderei o motor de crédito conectado a vários parceiros, para financiamento odontológico, médico, de clínicas e de franquias (cerca de **R$ 10 milhões por ano**), e **2 bancos digitais**, PF e PJ, construídos do zero via BaaS (Banking as a Service).',
              'Portais B2B e B2B2C: liderei os portais de compra de produtos e serviços para lojistas e unidades de negócio, e conduzi o portfólio com o C-Level de tecnologia, marketing, operações e vendas.',
            ],
          },
        ],
      },
      {
        role: 'Head de Produto',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Set/2019 – Nov/2020',
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Fiz o 0 a 1 da startup, da ideação ao mercado: base do crescimento de **zero a 7 dígitos** de faturamento em 2 anos.',
              'Contratei e liderei o time de produto, estruturei discovery e delivery e implantei métricas de CSAT e NPS.',
            ],
          },
        ],
      },
      {
        role: 'Product Manager',
        company: 'Cartão de TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Fev/2019 – Set/2019',
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Defini a visão de produto e conduzi product discovery e lean inception, alinhando negócio e times ágeis.',
            ],
          },
        ],
      },
      {
        role: 'Gerente de Projetos de Tecnologia',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2016 – Dez/2018',
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Conduzi projetos de software de ponta a ponta (escopo, cronograma, orçamento, riscos e qualidade) para indústria, alimentos, gás, segurança e saúde, com clientes como PifPaf, Promed e Gasox.',
            ],
          },
        ],
      },
      {
        role: 'Analista de Sistemas',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2015 – Dez/2015',
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Desenhei módulos sob medida para cada cliente e coordenei testes, homologação e entrega.',
            ],
          },
        ],
      },
      {
        role: 'Analista de Requisitos',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Abr/2014 – Dez/2014',
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Levantei as necessidades dos clientes e transformei em requisitos e escopo para o time de desenvolvimento.',
            ],
          },
        ],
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
        title: 'Agente de IA que cota medicamentos em mais de 20 fornecedores e já faz a compra',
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
        key: 'boacha',
        title: 'Website imersivo com produtos em 3D e captação de revendedores',
        alt: 'Abertura do site da Produtos Boachá, com um picolé de acerola e a frase Onde a fruta é fruta',
        summary:
          'Site da Produtos Boachá, fábrica de picolés, sorvetes, açaí e polpas de Ipaba (MG), criado com apoio de IA do visual ao código. No ar em produtosboacha.com.br.',
        challenge:
          'Apresentar dezenas de sabores em várias linhas de produto, receber pedidos de revenda e de festas e fazer a marca ser encontrada em buscadores e em assistentes de IA.',
        solution:
          'Site estático com picolés em 3D, carrosséis por linha de produto, catálogo em PDF, uma página para cada linha e três formulários: contato, revenda com freezer e festas. Dados estruturados, sitemap e llms.txt deixam o conteúdo legível para buscadores e assistentes de IA.',
        results: [
          'Em produção em produtosboacha.com.br',
          '10 páginas, com 46 sabores de picolé e 5 mini paletas organizados por linha',
          '19 perguntas frequentes publicadas também como dados estruturados',
          'Hospedado no GitHub Pages, sem servidor',
        ],
        tags: ['IA generativa', 'Site institucional', 'SEO', 'GEO', 'Dados estruturados', 'GitHub Pages'],
      },
      {
        key: 'voos',
        title: 'Agente de viagens que caça passagens baratas e leva direto à compra',
        alt: 'Painel do monitor de voos saindo de Ribeirão Preto',
        summary:
          'Painel que acompanha, 3 vezes por dia, os preços das passagens saindo de Ribeirão Preto (RAO) para 28 destinos no Brasil, com calendário dos períodos de viagem e avisos de queda de preço.',
        challenge:
          'Achar passagem barata saindo de um aeroporto regional exige pesquisar destino por destino e data por data no Google Voos, todos os dias, sem histórico para saber se o preço está bom.',
        solution:
          'Coletor em Python que usa a busca Explorar do Google Voos, guarda o histórico de preços por destino e data e publica um painel com o menor preço de cada destino nas janelas de 7, 15 e 30 dias, calendários dos períodos em foco e avisos quando o preço cai.',
        results: [
          'Do zero ao ar em um dia, construído com apoio de IA',
          '28 destinos e os próximos 30 dias conferidos 3 vezes por dia',
          'Roda de graça no GitHub Actions e no GitHub Pages, sem servidor',
          'Painel em domínio próprio',
        ],
        tags: ['Python', 'GitHub Actions', 'GitHub Pages', 'Google Voos', 'Automação', 'Dados'],
      },
      {
        key: 'danfe',
        title: 'API gratuita que transforma XML de NF-e em PDF com link público na hora',
        alt: 'Capa do case XML de NF-e em PDF com URL pública',
        summary:
          'Ferramenta gratuita e API pública que converte XML de NF-e em PDF do DANFE com URL pública — sem cadastro, sem chave de API e sem custo por documento.',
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
    ],
  },
  skills: {
    title: 'Skills e competências',
    groups: [
      {
        name: 'IA e agentes',
        items: [
          'IA generativa (GenAI)',
          'LLMs',
          'Agentes de IA (AI Agents)',
          'IA agêntica (Agentic AI)',
          'Multiagentes e orquestração',
          'IA conversacional',
          'RAG',
          'Embeddings',
          'Bancos vetoriais',
          'Busca híbrida e reranking',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol)',
          'Engenharia de prompt',
          'Engenharia de contexto',
          'Evals',
          'Testes A/B de prompts e modelos',
          'Guardrails',
          'Human-in-the-loop',
          'Fine-tuning',
          'Observabilidade de LLMs',
          'Multi-LLM',
          'Otimização de custo de inferência',
          'Análise de sentimento',
          'Governança de IA',
          'Machine Learning',
          'PLN (NLP)',
          'Automação no-code e low-code',
        ],
      },
      {
        name: 'Produto',
        items: [
          'Product Management',
          'Estratégia de produto',
          'Product Discovery',
          'Product Delivery',
          'Roadmap',
          'Gestão de portfólio',
          'OKRs e KPIs',
          'Go-to-Market (GTM)',
          'Backlog',
          'Priorização (RICE, WSJF, Kano)',
          'Jobs to Be Done',
          'Opportunity Solution Tree',
          'User Research',
          'Testes A/B e experimentação',
        ],
      },
      {
        name: 'Dados e tecnologia',
        items: [
          'SQL',
          'BigQuery',
          'Product Analytics',
          'Funil e coorte',
          'LTV e CAC',
          'CDP',
          'CRM e Martech',
          'NPS e CSAT',
          'APIs REST',
          'Arquitetura orientada a eventos',
          'Webhooks',
          'Microsserviços',
          'CI/CD',
          'LGPD',
        ],
      },
      {
        name: 'Negócio',
        items: [
          'SaaS B2B',
          'WhatsApp Business Platform',
          'RCS',
          'Fintech',
          'Pagamentos e gateway (PCI-DSS)',
          'Crédito',
          'Antifraude',
          'BaaS',
          'Cashback e fidelidade',
          'E-commerce e varejo omnichannel',
          'Saúde',
          'SuperApp',
          'B2B, B2C e B2B2C',
        ],
      },
      {
        name: 'Liderança',
        items: [
          'Gestão de pessoas',
          'Contratação e desenvolvimento de talentos',
          'Gestão de stakeholders e C-Level',
          'Gestão de projetos e PMO',
          'CAPEX e OPEX',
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
