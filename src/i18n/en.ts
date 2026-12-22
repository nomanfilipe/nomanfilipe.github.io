import type { Content } from './types';

const en: Content = {
  lang: 'en',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead | AI Agents and SaaS',
    description:
      'AI Product Lead and Group Product Manager with 10+ years in SaaS, fintech, healthcare and e-commerce. AI agents, LLMs, RAG and payments. See the resume.',
  },
  nav: {
    experience: 'Experience',
    education: 'Education',
    cases: 'AI Cases',
    skills: 'Skills',
    testimonials: 'Testimonials',
    blog: 'Blog',
    contact: 'Contact',
  },
  ui: {
    menu: 'Menu',
    close: 'Close',
    theme: 'Toggle light/dark theme',
    language: 'Language',
    showMore: 'Show responsibilities',
    showLess: 'Hide responsibilities',
    skip: 'Skip to content',
  },
  hero: {
    role: 'AI Product Lead | Group Product Manager',
    headline: 'Connecting vision, customer and execution to deliver results',
    intro:
      'I work at the intersection of agentic AI and high-volume conversational SaaS. Today I lead the Cross domain at Octadesk (LWSA): WOZ, the AI agent engine, integrations and automations, and data.',
    cv: 'Download CV',
    cases: 'See AI Cases',
    blog: 'Read the blog',
    stats: [
      { value: '10+', label: 'years of experience' },
      { value: '5M+', label: 'impacted users' },
      { value: '40+', label: 'led projects' },
    ],
    ledgerTitle: 'Selected results',
    ledger: [
      { value: '+30 p.p.', label: 'in conversation resolution rate with WOZ 4', where: 'Octadesk' },
      { value: '−35%', label: 'in the monthly cost of the WOZ product', where: 'Octadesk' },
      { value: '5M+', label: 'users on the Cartão de TODOS SuperApp, built from scratch', where: 'Mais TODOS' },
      { value: 'R$ 900k', label: 'saved per year with an in-house AI product datasheet', where: 'Loja do Mecânico' },
      { value: '+316%', label: 'in product reviews per month', where: 'Loja do Mecânico' },
    ],
  },
  experience: {
    title: 'Professional experience',
    items: [
      {
        role: 'Product Lead',
        company: 'Octadesk (LWSA group)',
        location: 'São Paulo – SP (hybrid)',
        period: 'Jan/2026 – Present',
        paragraphs: [
          'I work at the intersection of agentic AI and high-volume conversational SaaS, seeking solutions that balance customer experience, operational cost and revenue.',
          'At Octadesk (LWSA), an official Meta BSP, I lead the Cross domain: AI agents (WOZ, the generative AI agent engine), the Meta front and the projects under Meta’s incentive programs, new channels (RCS and Telegram), integrations and automations, and data (internal CDP).',
        ],
        groups: [
          {
            title: 'Main deliveries and results',
            items: [
              'Conceived and led WOZ 4, the new generation of the AI agent engine: replaced a pipeline of chained micro-prompts (intent classifier, collection, search and answer) with a single-prompt architecture using native tool calling (function calling) for semantic knowledge-base search (RAG with embeddings and a vector database), data collection, automated task execution, handoff and closing, plus guardrails and stateful session memory. Result: +30 p.p. in conversation resolution and a 35% reduction in the product\'s monthly cost.',
              'AI platform with a conversational assistant that builds, optimizes and tests multi-agents, with HTTPS integrations, MCP Client and Server, follow-up, BYOK, multi-LLM and LLM routing by complexity.',
              'WhatsApp Payments and payment integration on other channels such as Telegram, RCS and Instagram.',
              'Conversation orchestration API + Meta Business Agent.',
              'Internal company-level CDP (Customer Data Platform) with a scoring and segmentation engine.',
              'New channel integrations: RCS and Telegram (broadcast and conversational).',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'Leadership of the Cross domain in the Artificial Intelligence vertical: integrations and automations, new channels and Meta.',
              'Leadership of a multidisciplinary team, GTM and direct interface with Platform Engineering, Customer Success, Sales, Marketing, Support and C-Level.',
              'AI governance and performance, defining answer-quality metrics, pipeline observability and data policy (LGPD).',
            ],
          },
        ],
        tags: ['AI/ML', 'AI Agents', 'LLM', 'Tool calling', 'SaaS', 'Copilot', 'Automation', 'CDP', 'WhatsApp'],
      },
      {
        role: 'Group Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        groups: [
          {
            title: 'Main deliveries and results',
            items: [
              'Development of conversational AI with NLP and Generative AI that increased conversion by 5 p.p. (product page to cart).',
              'Led the refactoring of the e-commerce payment flow, which resulted in +5 p.p. in credit card payments and R$ 1.2 million less in chargebacks (2024 to 2025).',
              'Implementation of an abandoned cart strategy via WhatsApp, with 5 p.p. conversion and +400% revenue.',
              'Martech: led the company’s cross-channel data unification project, cutting marketing costs by 10%.',
              "Development of a proprietary credit engine that increased the company's B2B sales by 30%.",
              'Development of a proprietary product datasheet with AI for classification, data extraction and standardization, saving R$ 900k per year versus a third-party solution and reducing product registration process time by 28%.',
              'Implementation of product reviews with AI-generated photos, videos and summaries that generated a 316% increase in reviews/month.',
              'Structuring of process and governance standards for projects and products, defining investments and costs (CAPEX and OPEX), rituals, metrics, objectives and communication.',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'Responsible for leading the strategy of digital channels (website, app, physical stores, POS and telesales) of Loja do Mecânico, currently the largest machinery and tools e-commerce in Brazil, aligning initiatives with business goals: from product development and conception to launch and post-implementation optimization.',
              'Leader of a 14-person team, responsible for managing Product Managers, Product Owners, UX/UI, ensuring strategic alignment and effective execution of product roadmaps.',
              'Prioritization and coordination of the development of solutions that optimize the customer experience, ensuring increased conversion and driving product sales.',
              'Management of all development phases and focal point with technology, marketing, operations and sales stakeholder areas.',
              'Analysis of market data, consumer behavior and performance metrics to identify opportunities for innovation and continuous improvement.',
              'Deep dive into the retail ecosystem to translate customer needs related to building, configuring and customizing processes, and to construct the product roadmap ensuring full alignment between business objectives and deliveries. Responsible for breaking down strategic goals (OKRs) into actionable initiatives and KPIs.',
            ],
          },
        ],
        tags: ['Product Strategy', 'E-commerce', 'AI/ML', 'Payments', 'Martech'],
      },
      {
        role: 'Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Oct/2023 – Mar/2024',
        groups: [
          {
            title: 'Main deliveries and results',
            items: [
              'Implementation of fraud prevention and mitigation strategies, notably reducing manual-desk approved chargeback by 52%.',
              'Multidisciplinary coordination to reduce losses and increase receivables reconciliation, which grew from 50% to 84%.',
              'Annual chargeback reduction of 0.1 p.p./year.',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'Led the consolidation and integration of the financial products area, promoting synergy between teams and processes to optimize results.',
              'Development and implementation of effective strategies for fraud prevention and mitigation, ensuring the security and integrity of financial operations.',
              'Bridge between technical and business areas, facilitating communication and strategic alignment to maximize the impact of implemented solutions.',
              'Management of the backlog and roadmap of the B2B company ERP (BSeller, JV with PetLove) based on risks, business objectives and the needs of areas and users.',
            ],
          },
        ],
        tags: ['Product Management', 'Payments', 'Fraud Prevention', 'ERP'],
      },
      {
        role: 'Director of Products',
        company: 'Mais TODOS (Cartão de TODOS Group)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        groups: [
          {
            title: 'Main deliveries and results',
            items: [
              "Led the development of the new technological ecosystem of the Cartão de Todos group, integrated with the company's ERP and business units. Highlight: leadership of the application (Wallet SuperApp B2C – Cartão de TODOS) developed from scratch, which reached more than 5 million users and 20 million beneficiaries. The solution was integrated with the health ERP of the medical clinics, generating more than 500 thousand monthly appointment bookings in addition to the digital availability of exam results. The application was also connected to several APIs from strategic suppliers such as Raia Drogasil, Ultragaz, TIM, AWIN, and to a proprietary and unified platform for merchants, with a closed-loop cashback system integrated with private label and POS linked to the commercialization of products and services throughout the partner network.",
              'Gateway development and PCI-DSS certification. Intelligent payment recurrence engine, responsible for transacting values in the 10-digit range annually.',
              'Development of a B2C credit engine connected to multiple partners, which offered credit for small dental and medical procedures (~R$ 10 million per year).',
              'Development of individual and business banks (using BaaS) integrated with the entire payment ecosystem.',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'B2B and B2B2C portals that enabled the purchase of product and service baskets by merchants and BUs.',
              'Strategic leadership of a product team with 25 employees: Product Managers, Product Owners, QA & Test Analysts, UX, UI, UX Writer and UX Research, defining and aligning scope and roadmaps of the teams within the Business Unit.',
              'Development and execution of the product portfolio vision, focusing on innovation, customer experience and sustainable growth.',
              'Responsible for the entire line of digital products: B2C App (Cartão de Todos), individual and business bank, Gateway and payment engine, B2B portals.',
              'Participation and conduct of strategic meetings with the C-Level (technology, marketing, operations and sales).',
              'Analysis of market data and consumer behavior to identify trends and opportunities for competitive differentiation.',
              'Complete product lifecycle management, ensuring quality, scalability and continuous adaptation to business demands.',
              'Employee development, promoting a culture of high performance and innovation.',
            ],
          },
        ],
        tags: ['Leadership', 'SuperApp', 'Gateway', 'Healthcare', 'Fintech'],
      },
      {
        role: 'Group Product Manager',
        company: 'Mais TODOS (Cartão de TODOS Group)',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Main deliveries and responsibilities',
            items: [
              "Creation and development of the company's first products and launches, from design and ideation to revenue advancement to the R$ 1 billion scale.",
              'Hiring and leadership of the Product team, focused on continuous improvement of the customer journey and optimization of the omnichannel experience.',
              'Definition of strategies for personalization, loyalty and increased customer satisfaction, aligned with market trends.',
              'Monitoring and building engagement metrics, using F4P, CSAT, NPS and feedback to drive improvements and innovations in products.',
              'Promotion of a customer-centric culture within teams, encouraging decisions based on data and qualitative and quantitative insights.',
            ],
          },
        ],
        tags: ['Startup', '0 to 1', 'Product Discovery', 'Growth'],
      },
      {
        role: 'Product Manager',
        company: 'Cartão de Todos',
        location: 'Ribeirão Preto – SP',
        period: 'Feb/2019 – Sep/2019',
        groups: [
          {
            title: 'Main deliveries and responsibilities',
            items: [
              'Definition of product/project vision and alignment with customer needs and strategic objectives.',
              'Backlog management and prioritization, refining requirements with development and design teams.',
              'Focal point between stakeholders and teams, leading expectation alignment.',
              'Product discovery, lean inception and support in strategic business decisions.',
              'Ensuring product quality criteria, business value and user satisfaction.',
              'Support in the adoption and implementation processes of solutions with clients.',
            ],
          },
        ],
        tags: ['Product Management', 'Backlog', 'Discovery', 'Stakeholder Management'],
      },
      {
        role: 'Technology Project Manager',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Apr/2014 – Dec/2018',
        groups: [
          {
            title: 'Main deliveries and responsibilities',
            items: [
              'Full management and execution of tech projects, ensuring compliance with established deadlines, budget and quality.',
              'Projects conducted for the industrial, food, gas, security and health segments, for clients such as PifPaf, Promed and Gasox.',
              'Establishment of the entire project scope, risk identification and elaboration of strategies to mitigate them, ensuring continuity and success of deliveries.',
              'Constant expectation alignment with clients, project follow-ups and relationship management.',
              'Implementation of flow optimization and creation of customized modules meeting the specific requirements of each client.',
              'Validation, approval and delivery of features against the schedule, with testing and validation of proposed vs. delivered solutions.',
            ],
          },
        ],
        tags: ['Project Management', 'B2B', 'Healthcare', 'CRM', 'B2B2C Portals', 'Industrial'],
      },
    ],
  },
  education: {
    title: 'Education, courses and certifications',
    academicTitle: 'Academic background',
    academic: [
      {
        course: 'Postgraduate in Artificial and Computational Intelligence',
        school: 'Federal University of Viçosa (UFV)',
        period: 'Aug/2025 – Present',
        status: 'In progress',
      },
      {
        course: 'MBA in Artificial Intelligence, Data Science and Big Data',
        school: 'Pontifical Catholic University of RS (PUC-RS)',
        period: 'Aug/2024 – Jul/2025',
        status: 'Completed',
      },
      {
        course: "Bachelor's Degree in Information Systems",
        school: 'Federal University of Jequitinhonha and Mucuri Valleys (UFVJM)',
        period: 'Jul/2006 – Jul/2011',
        status: 'Completed',
      },
    ],
    certsTitle: 'Certifications',
    coursesTitle: 'Specialized courses',
    courses: [
      'Competitive Project Management – SUNY (USA, NY)',
      'Leadership and Business Strategy – TERA',
      'Product Strategy – TERA',
      'AI in Digital Business – TERA',
      'SQL for Product Managers – TRYBE',
      'Product Discovery – PM3',
      'Product Management – PM3',
      'JIRA with AI – YesAgile',
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Upper intermediate (fluent technical reading)' },
      { name: 'Spanish', level: 'Intermediate' },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Here I share projects, experiments and learnings with AI.',
    challenge: 'Challenge',
    solution: 'Solution',
    results: 'Results',
    visit: 'Visit site',
    items: [
      {
        key: 'voos',
        title: 'Flight monitor from Ribeirão Preto',
        alt: 'Dashboard of the flight monitor from Ribeirão Preto',
        summary:
          'A dashboard that tracks, 3 times a day, fares from Ribeirão Preto (RAO) to 28 destinations in Brazil, with a calendar for planned trip dates and price drop alerts.',
        link: 'https://voos.filipenoman.com.br/',
        challenge:
          'Finding cheap fares from a regional airport means searching Google Flights destination by destination and date by date every day, with no history to tell whether a price is good.',
        solution:
          'A Python collector that uses Google Flights Explore, stores price history by destination and date, and publishes a dashboard with the lowest fare per destination in 7, 15 and 30 day windows, calendars for the trip dates in focus and alerts when prices drop.',
        results: [
          'From zero to live in one day, built with AI assistance',
          '28 destinations and the next 30 days checked 3 times a day',
          'Runs for free on GitHub Actions and GitHub Pages, no server',
          'Dashboard on my own domain: voos.filipenoman.com.br',
        ],
        tags: ['Python', 'GitHub Actions', 'GitHub Pages', 'Google Flights', 'Automation', 'Data'],
      },
      {
        key: 'danfe',
        title: 'XML de NF-e em PDF com URL pública',
        alt: 'Cover of the NF-e XML to PDF case',
        summary:
          'Free tool and public API that converts NF-e XML into a DANFE PDF with a public URL — no signup, no API key and no per-document cost.',
        link: 'https://danfe-magic-maker.lovable.app/',
        challenge:
          'VTEX endpoints and many other platforms, ERPs, etc. only return the NF-e XML without the DANFE PDF and without a public URL to send to the end customer. Today the market solves this with paid services (MeuDanfe API, Focus NFe, NFe.io, WebmaniaBR) that charge from R$0.03 to R$0.30 per document and still require authentication, billing and key management. For high-volume operations this becomes meaningful recurring cost; for devs and small operations it adds unnecessary friction.',
        solution:
          'Free service + open public API (no auth). Users paste the XML or upload the .xml and instantly receive the DANFE PDF hosted with a stable public URL, ready to share. Or a single POST with the XML body to the public endpoint returns the PDF URL — integrable in minutes, with NF-e parsing and DANFE rendering 100% server-side.',
        results: [
          'MVP delivered and published in under 24h',
          'Open public API, no key and no per-document cost',
          'Public PDF URL ready to attach anywhere',
          'Free alternative to services that charge per generation',
        ],
        tags: ['SaaS', 'Public API', 'NF-e', 'DANFE', 'VTEX', 'E-commerce', 'Lovable Cloud', 'Edge Functions', 'Open Tool'],
      },
      {
        key: 'retiro',
        title: 'Retiro Mariah 2026',
        alt: 'Cover of the Retiro Mariah 2026 case',
        summary:
          'Implementation of an event one-page + admin panel. Complete landing page for a religious event with online ticket sales.',
        link: 'https://retiromariah.com.br/',
        challenge:
          'Create a professional digital presence for a spiritual retreat that conveyed credibility, facilitated online ticket sales, payment administration, control and custom email sending.',
        solution:
          'Development of a responsive landing page with payment gateway integration (Mercado Pago) and design aligned with the event identity. Built with React, TypeScript and Tailwind CSS.',
        results: [
          'Site published and functional in less than 48 hours',
          'Responsive design optimized for mobile and desktop',
          'Payment system integration for ticket sales',
          'Complete admin with ticket management, payments and email sending',
        ],
        tags: ['One Page', 'Internal Admin', 'UI/UX', 'Mercado Pago', 'Ticket Management', 'Payment Management', 'Custom Email Management'],
      },
    ],
  },
  skills: {
    title: 'Skills and competencies',
    groups: [
      {
        name: 'Artificial intelligence and agents',
        items: [
          'Generative AI (GenAI)',
          'LLMs (Large Language Models)',
          'AI Agents',
          'Agentic AI',
          'Multi-agent systems',
          'Conversational AI',
          'RAG (Retrieval-Augmented Generation)',
          'Embeddings',
          'Vector databases',
          'Semantic search',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol)',
          'Prompt Engineering',
          'Context Engineering',
          'Agent and model evaluation (evals)',
          'Guardrails',
          'LLM observability',
          'Multi-LLM and model routing',
          'Inference cost optimization',
          'AI governance',
          'Machine Learning',
          'NLP',
          'Recommendation and personalization',
          'Rapid prototyping with AI',
        ],
      },
      {
        name: 'Product management',
        items: [
          'Product Management',
          'Product Strategy',
          'Product Discovery',
          'Product Delivery',
          'Product Roadmap',
          'Portfolio management',
          'OKRs and KPIs',
          'Go-to-Market (GTM)',
          'Backlog and user stories',
          'Prioritization (RICE, ICE, MoSCoW, WSJF, Kano)',
          'Opportunity Solution Tree',
          'Jobs to Be Done (JTBD)',
          'User Research',
          'Design Thinking',
          'Lean Startup',
          'Lean Inception',
          'Value Proposition Canvas',
          'Business Model Canvas',
          'Feature flags and gradual rollout',
        ],
      },
      {
        name: 'Data and growth',
        items: [
          'SQL',
          'BigQuery',
          'Product Analytics',
          'A/B testing and experimentation',
          'Funnel and cohort analysis',
          'Event tracking',
          'LTV and CAC',
          'Attribution modeling',
          'Server-side tracking',
          'CDP (Customer Data Platform)',
          'CRM and Martech',
          'NPS and CSAT',
        ],
      },
      {
        name: 'Business domains',
        items: [
          'B2B SaaS',
          'WhatsApp Business Platform',
          'Meta Business Agent',
          'RCS and Telegram',
          'Fintech',
          'Payments and payment gateway (PCI-DSS)',
          'Credit',
          'Fraud prevention and chargeback',
          'BaaS (Banking as a Service)',
          'Cashback and loyalty',
          'E-commerce and omnichannel retail',
          'Healthcare',
          'SuperApp',
          'B2B, B2C and B2B2C',
        ],
      },
      {
        name: 'Technology',
        items: [
          'REST APIs',
          'Webhooks',
          'Systems integration',
          'Event-driven architecture',
          'Microservices',
          'DevOps and CI/CD',
          'Information security (ISO/IEC 27001)',
          'Data privacy (LGPD)',
        ],
      },
      {
        name: 'Leadership and management',
        items: [
          'Cross-functional team leadership',
          'People management',
          'Hiring and talent development',
          'Stakeholder and C-level management',
          'Project management and PMO',
          'Risk and dependency management',
          'CAPEX and OPEX management',
          'Agile (Scrum, Kanban, SAFe)',
          'Flight Levels',
        ],
      },
    ],
    toolsTitle: 'Tools & technologies',
  },
  testimonials: {
    title: 'What people say about me',
    intro: 'Recommendations from professionals I had the pleasure of working with.',
    items: [
      {
        key: 'nayara',
        quote:
          'Filipe exercises his leadership in an ethical, spontaneous and captivating way, dedicating attention and care to his collaborators. In his expertise, he is able to develop long-term strategies, as well as make quick deliveries of results. I had the joy of being part of more than one of the teams he led, which allowed me to learn a lot.',
        name: 'Nayara Ribeiro',
        role: 'Product Manager | Product Owner',
      },
      {
        key: 'marilia',
        quote:
          'I had the opportunity to work with Luiz Filipe during a very important period of my professional career. As a leader, Filipe has a unique ability to develop people. He leads the team with clarity, patience and purpose, always encouraging study and the pursuit of knowledge.',
        name: 'Marilia Soares',
        role: 'Product Owner | Pagamentos & Automação',
      },
      {
        key: 'vinicius',
        quote:
          'I had the opportunity to work and learn about his exceptional skills. I was impressed with his creativity, responsibility and leadership skills, making him one of the best leaders I have ever had contact with. He is able to think outside the box and find innovative solutions.',
        name: 'Vinicius Alencar',
        role: 'Tech Manager | Software Developer',
      },
      {
        key: 'fernanda',
        quote:
          "I had the privilege of being led by Filipe and I can say he is an exemplary leader. Beyond his undeniable technical knowledge in Product, he has enormous charisma and responsibility in leading the team. With him, I learned valuable lessons about strategy and leadership that I'll carry for life. Under his management, he built our area from scratch, transforming processes into an agile, high-quality pipeline. He is the kind of manager who inspires by example, develops talent and delivers outstanding results.",
        name: 'Fernanda Queiroz',
        role: 'UX/UI Lead | AI Design Lead',
      },
    ],
  },
  blog: {
    title: 'Blog',
    intro: 'News, learnings and behind the scenes of product and AI. Posts are written in Portuguese.',
    empty: 'The first post is coming soon. Meanwhile, follow me on LinkedIn.',
    all: 'See all posts',
    follow: 'Follow on LinkedIn',
  },
  contact: {
    title: "Let's talk?",
    text: "I'm open to new opportunities and conversations about digital products and projects.",
    email: 'Email',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
  },
  footer: { rights: 'All rights reserved.', rss: 'Blog RSS' },
};

export default en;
