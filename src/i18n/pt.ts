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
        paragraphs: ['SaaS B2B de atendimento conversacional e BSP oficial da Meta. Desde setembro, com escopo ampliado, lidero todo o domínio Cross: além de Inteligência Artificial (WOZ), integrações e automações, os pods Meta e Canais.'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Respondo por visão, estratégia de produto, roadmap e go-to-market (GTM), com pods multidisciplinares de produto, design e engenharia e interface direta com o C-Level.',
              'Entreguei a Conversation Orchestration API (orquestração de conversas) e o WhatsApp Payments (pagamento dentro da conversa), que renderam **US$ 100 mil** em incentivo da Meta. Também lidero o projeto do Meta Business Agent.',
              'Liderei a criação da plataforma de IA com assistente conversacional que cria, otimiza e testa multiagentes, com integrações HTTPS, MCP Client e Server, follow-up, BYOK, multi-LLM e roteamento de LLMs por complexidade.',
              'Desenvolvi a análise de conversas com IA (conversation analytics): minera, agrupa por tema e categoriza todas as conversas e destaca as que precisam de atenção. O resumo final, com motivo do contato, sentimento e próximos passos, vira memória do agente na interação seguinte.',
              'Lancei RCS e Telegram na plataforma omnichannel, com disparo e atendimento conversacional.',
              'Evoluo o motor de IA com reranking e busca híbrida, fine-tuning, testes A/B de prompts e modelos e human-in-the-loop, com governança de IA, observabilidade de LLMs e LGPD.',
            ],
          },
        ],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Jan/2026 – Ago/2026',
        paragraphs: ['Liderei a squad de Inteligência Artificial, Integrações e Automações, responsável pelo WOZ, motor de agentes de IA generativa.'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Concebi e liderei o WOZ 4, nova geração do motor: **+30 p.p.** na taxa de resolução de conversas e **−35%** no custo mensal do produto. Troquei uma cadeia de micro-prompts por prompt único com tool calling nativo (function calling), RAG com embeddings e banco vetorial, guardrails e memória de sessão.',
              'Evoluí as tarefas automatizadas, em que o agente coleta dados na conversa e consulta sistemas externos via API.',
              'Liderei a construção do CDP (Customer Data Platform) interno, com motor de score e segmentação de clientes.',
            ],
          },
        ],
      },
      {
        role: 'Head de Produto (Group Product Manager)',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Out/2025',
        paragraphs: ['Maior e-commerce de máquinas e ferramentas do Brasil, com operação omnichannel (site, app, lojas físicas, PDV e televendas). Defini a estratégia dos canais digitais e liderei **14 pessoas** (PMs, POs e UX/UI Designers), com roadmap guiado por OKRs, product discovery e gestão de CAPEX e OPEX.'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Lancei assistente de IA conversacional com PLN (NLP) e IA generativa: **+5 p.p.** de conversão da página de produto ao carrinho.',
              'Refatorei o fluxo de pagamentos do e-commerce: **+5 p.p.** em cartão de crédito e **R$ 1,2 milhão** a menos em chargeback (de 2024 para 2025).',
              'Criei ficha técnica com IA que classifica produtos, extrai e padroniza os dados do catálogo: **R$ 900 mil por ano** de economia com solução terceira e **28%** menos tempo de cadastro.',
              'Desenvolvi motor de crédito próprio, que aumentou em **30%** as vendas B2B.',
              'Implementei a recuperação de carrinhos abandonados via WhatsApp (CRM): **5 p.p.** de conversão e **+400%** de receita.',
              'Lancei avaliações de produtos com fotos, vídeos e resumos gerados por IA: **+316%** de avaliações por mês.',
              'Unifiquei os dados cross-channel no projeto de Martech: **−10%** nos custos de marketing.',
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
              'Implementei a estratégia de prevenção a fraudes (antifraude): **−52%** no chargeback aprovado pela mesa manual e **−0,1 p.p.** ao ano no chargeback.',
              'Elevei a conciliação de recebíveis de **50% para 84%**, com times multidisciplinares.',
              'Consolidei a área de produtos financeiros e gerenciei o backlog e o roadmap do ERP B2B da companhia (BSeller, JV com PetLove).',
            ],
          },
        ],
      },
      {
        role: 'CPO (Diretor de Produtos)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – Mai/2023',
        paragraphs: ['Startup de tecnologia do Grupo Cartão de TODOS. Cheguei a CPO (Chief Product Officer) em menos de dois anos no grupo. Respondi por toda a linha de produtos digitais e por uma área de **25 pessoas** (PMs, POs, QA, UX, UI, UX Writing e UX Research).'],
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Criei o SuperApp Cartão de TODOS (wallet B2C), do zero a mais de **5 milhões de usuários** e **20 milhões** de beneficiários, integrado ao ERP de saúde das clínicas, com **500 mil+** consultas agendadas por mês e resultados de exames no app.',
              'Desenvolvi gateway de pagamentos com certificação PCI-DSS e motor de recorrência inteligente, que transaciona **10 dígitos por ano**.',
              'Criei a plataforma de lojistas, com cashback closed loop, private label e POS, conectada por APIs a parceiros como Raia Drogasil, Ultragaz, TIM e AWIN.',
              'Desenvolvi motor de crédito B2C para procedimentos médicos e odontológicos (**~R$ 10 milhões por ano**), com múltiplos parceiros.',
              'Desenvolvi bancos digitais PF e PJ via BaaS (Banking as a Service) e portais B2B e B2B2C para lojistas e unidades de negócio.',
            ],
          },
        ],
      },
      {
        role: 'Head de Produto (Group Product Manager)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Set/2019 – Nov/2020',
        groups: [
          {
            title: 'Entregas e resultados',
            items: [
              'Fiz o 0 a 1 da startup, da ideação ao mercado: base do crescimento de **zero a 7 dígitos** de faturamento em 2 anos.',
              'Contratei e liderei o time de produto e estruturei a esteira de discovery e delivery.',
              'Defini estratégias de personalização e fidelização e implantei métricas de satisfação (F4P, CSAT e NPS).',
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
              'Defini a visão de produto, gerenciei e priorizei o backlog e conduzi product discovery e lean inception com stakeholders de negócio e times ágeis.',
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
              'Gerenciei projetos de software de ponta a ponta (escopo, cronograma, orçamento, riscos e qualidade) nos segmentos industrial, alimentos, gás, segurança e saúde, com clientes como PifPaf, Promed e Gasox.',
              'Conduzi a gestão de stakeholders e o relacionamento com os clientes.',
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
              'Fiz a análise de sistemas, desenhei módulos personalizados para cada cliente e coordenei testes, homologação e entrega.',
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
