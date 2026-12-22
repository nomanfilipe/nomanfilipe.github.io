import type { Content } from './types';

const en: Content = {
  lang: 'en',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead | AI Agents and SaaS',
    description:
      'AI Product Lead and Head of Product with 10+ years in SaaS, fintech, healthcare and e-commerce. AI agents, LLMs, RAG and payments. See the resume.',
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
    role: 'AI Product Lead | Head of Product',
    headline: 'Connecting vision, customer and execution to deliver results',
    intro:
      'I work at the intersection of agentic AI and high-volume conversational SaaS. Today I lead the Cross domain at Octadesk (LWSA): AI, integrations and automation, Meta and channels.',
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
        role: 'AI Domain Product Lead',
        company: 'Octadesk (LWSA group)',
        location: 'São Paulo – SP (hybrid)',
        period: 'Sep/2026 – Present',
        paragraphs: ['B2B conversational customer service SaaS and official Meta BSP. Since September, with a broader scope, I lead the entire Cross domain: on top of Artificial Intelligence (WOZ), integrations and automation, the Meta and Channels pods.'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Own vision, product strategy, roadmap and go-to-market (GTM), with cross-functional pods of product, design and engineering and direct access to the C-level.',
              'Delivered the Conversation Orchestration API and WhatsApp Payments (in-chat payments), which earned **US$100,000** in incentives from Meta. Also lead the Meta Business Agent project.',
              'Led the creation of the AI platform with a conversational assistant that builds, optimizes and tests multi-agents, with HTTPS integrations, MCP Client and Server, follow-up, BYOK, multi-LLM and LLM routing by complexity.',
              'Developed AI conversation analytics: it mines every conversation, clusters by topic, categorizes and flags the ones that need attention. The final summary, with contact reason, sentiment and next steps, becomes agent memory in the next interaction.',
              'Launched RCS and Telegram on the omnichannel platform, for outbound and conversational messaging.',
              'Drive the AI engine forward with reranking and hybrid search, fine-tuning, A/B testing of prompts and models and human-in-the-loop, with AI governance, LLM observability and LGPD (Brazil’s data protection law).',
            ],
          },
        ],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (LWSA group)',
        location: 'São Paulo – SP (hybrid)',
        period: 'Jan/2026 – Aug/2026',
        paragraphs: ['Led the Artificial Intelligence, Integrations and Automation squad, responsible for WOZ, the generative AI agent engine.'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Designed and led WOZ 4, the new generation of the engine: **+30 p.p.** in conversation resolution rate and **−35%** in the product’s monthly cost. Replaced a chain of micro-prompts with a single prompt with native tool calling (function calling), RAG with embeddings and a vector database, guardrails and session memory.',
              'Evolved the automated tasks, in which the agent collects data in the conversation and queries external systems through APIs.',
              'Led the build of the internal CDP (Customer Data Platform), with a scoring and customer segmentation engine.',
            ],
          },
        ],
      },
      {
        role: 'Head of Product (Group Product Manager)',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        paragraphs: ['Brazil’s largest e-commerce for machines and tools, with an omnichannel operation (site, app, physical stores, POS and telesales). Defined the digital channels strategy and led **14 people** (PMs, POs and UX/UI Designers), with an OKR-driven roadmap, product discovery and CAPEX and OPEX management.'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Launched a conversational AI assistant with NLP and generative AI: **+5 p.p.** in product page to cart conversion.',
              'Refactored the e-commerce payment flow: **+5 p.p.** in credit card payments and **R$ 1.2 million** less in chargebacks (2024 to 2025).',
              'Created an AI product spec sheet that classifies products and extracts and standardizes catalog data: **R$ 900,000 per year** saved on a third-party solution and **28%** less registration time.',
              'Developed a proprietary credit engine that increased B2B sales by **30%**.',
              'Implemented abandoned cart recovery via WhatsApp (CRM): **5 p.p.** conversion and **+400%** in revenue.',
              'Launched product reviews with photos, videos and AI-generated summaries: **+316%** reviews per month.',
              'Unified cross-channel data in the Martech project: **−10%** in marketing costs.',
            ],
          },
        ],
      },
      {
        role: 'Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Oct/2023 – Mar/2024',
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Implemented the fraud prevention strategy: **−52%** in chargebacks approved by manual review and **−0.1 p.p.** per year in chargebacks.',
              'Raised receivables reconciliation from **50% to 84%**, with cross-functional teams.',
              'Consolidated the financial products area and managed the backlog and roadmap of the company’s B2B ERP (BSeller, JV with PetLove).',
            ],
          },
        ],
      },
      {
        role: 'CPO (Chief Product Officer)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        paragraphs: ['Technology startup of the Cartão de TODOS Group. Became CPO in less than two years in the group. Owned the entire digital product line and a **25-person** area (PMs, POs, QA, UX, UI, UX Writing and UX Research).'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Created the Cartão de TODOS SuperApp (B2C wallet), from zero to more than **5 million users** and **20 million** beneficiaries, integrated with the clinics’ healthcare ERP, with **500,000+** appointments booked per month and exam results in the app.',
              'Developed a PCI-DSS certified payment gateway and a smart recurring payments engine that processes **10-digit amounts per year**.',
              'Created the merchant platform, with closed-loop cashback, private label and POS, connected through APIs to partners such as Raia Drogasil, Ultragaz, TIM and AWIN.',
              'Developed a B2C credit engine for medical and dental procedures (**~R$ 10 million per year**), with multiple partners.',
              'Developed digital banks for individuals and companies via BaaS (Banking as a Service) and B2B and B2B2C portals for merchants and business units.',
            ],
          },
        ],
      },
      {
        role: 'Head of Product (Group Product Manager)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Took the startup from 0 to 1, from ideation to market: the foundation for growth from **zero to 7 digits** in revenue in 2 years.',
              'Hired and led the product team and structured the discovery and delivery pipeline.',
              'Defined personalization and loyalty strategies and implemented satisfaction metrics (F4P, CSAT and NPS).',
            ],
          },
        ],
      },
      {
        role: 'Product Manager',
        company: 'Cartão de TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Feb/2019 – Sep/2019',
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Defined the product vision, managed and prioritized the backlog and ran product discovery and lean inception with business stakeholders and agile teams.',
            ],
          },
        ],
      },
      {
        role: 'Technology Project Manager',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2016 – Dec/2018',
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Managed software projects end to end (scope, schedule, budget, risk and quality) in the industrial, food, gas, security and healthcare segments, with clients such as PifPaf, Promed and Gasox.',
              'Handled stakeholder management and client relationships.',
            ],
          },
        ],
      },
      {
        role: 'Systems Analyst',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2015 – Dec/2015',
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Performed systems analysis, designed custom modules for each client and coordinated testing, acceptance and delivery.',
            ],
          },
        ],
      },
      {
        role: 'Requirements Analyst',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Apr/2014 – Dec/2014',
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Gathered client needs and turned them into requirements and scope for the development team.',
            ],
          },
        ],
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
        period: 'Aug/2025 – Sep/2026',
        status: 'Completed',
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
        key: 'cotacao',
        title: 'Quoting and purchasing agent for pharmacies',
        alt: 'Price comparison by supplier built by the quoting agent',
        summary:
          'An AI agent that reads the pharmacy’s restock list, logs into the ordering systems of more than 20 suppliers, checks the price of each medicine, builds a side-by-side comparison and places the order. It runs every night, from quote to purchase.',
        challenge:
          'Buying well defines a pharmacy’s margin, but quoting and buying is manual: each supplier has a different ordering portal or program, with its own login, catalog and payment terms. Comparing item by item, supplier by supplier, is slow and repetitive work.',
        solution: 'An autonomous AI agent that handles purchasing end to end:',
        solutionItems: [
          'Reads the list of what needs to be bought straight from the restock screen of the purchasing system',
          'Navigates ordering portals and programs installed on the computer, as a buyer would',
          'Checks the price of each medicine across more than 20 suppliers, with each one’s payment terms',
          'Builds a report with one price column per supplier and saves it to a shared folder',
          'Places the order in the supplier’s system',
          'Runs every night',
        ],
        tags: ['AI agents', 'Browser automation', 'Computer use', 'Procurement', 'Pharmacy retail'],
      },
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
        name: 'AI and agents',
        items: [
          'Generative AI (GenAI)',
          'LLMs',
          'AI Agents',
          'Agentic AI',
          'Multi-agent orchestration',
          'Conversational AI',
          'RAG',
          'Embeddings',
          'Vector databases',
          'Hybrid search and reranking',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol)',
          'Prompt engineering',
          'Context engineering',
          'Evals',
          'A/B testing of prompts and models',
          'Guardrails',
          'Human-in-the-loop',
          'Fine-tuning',
          'LLM observability',
          'Multi-LLM',
          'Sentiment analysis',
          'AI governance',
          'Machine Learning',
          'NLP',
          'No-code and low-code automation',
        ],
      },
      {
        name: 'Product',
        items: [
          'Product Management',
          'Product Strategy',
          'Product Discovery',
          'Product Delivery',
          'Roadmap',
          'Portfolio management',
          'OKRs and KPIs',
          'Go-to-Market (GTM)',
          'Backlog',
          'Prioritization (RICE, WSJF, Kano)',
          'Jobs to Be Done',
          'Opportunity Solution Tree',
          'User Research',
          'A/B testing and experimentation',
        ],
      },
      {
        name: 'Data and technology',
        items: [
          'SQL',
          'BigQuery',
          'Product Analytics',
          'Funnel and cohort analysis',
          'LTV and CAC',
          'CDP',
          'CRM and Martech',
          'NPS and CSAT',
          'REST APIs',
          'Webhooks',
          'Microservices',
          'CI/CD',
          'LGPD',
        ],
      },
      {
        name: 'Business',
        items: [
          'B2B SaaS',
          'WhatsApp Business Platform',
          'RCS',
          'Fintech',
          'Payments and gateway (PCI-DSS)',
          'Credit',
          'Fraud prevention',
          'BaaS',
          'Cashback and loyalty',
          'E-commerce and omnichannel retail',
          'Healthcare',
          'SuperApp',
          'B2B, B2C and B2B2C',
        ],
      },
      {
        name: 'Leadership',
        items: [
          'People management',
          'Hiring and talent development',
          'Stakeholder and C-level management',
          'Project management and PMO',
          'CAPEX and OPEX',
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
    text: 'I enjoy exchanging ideas about product, AI agents and digital projects. Reach me wherever you prefer.',
    email: 'Email',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
  },
  footer: { rights: 'All rights reserved.', rss: 'Blog RSS' },
};

export default en;
