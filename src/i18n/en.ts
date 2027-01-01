import type { Content } from './types';

const en: Content = {
  lang: 'en',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead and Head of Product',
    description:
      '10+ years leading product in SaaS, fintech, healthcare and e-commerce. AI agents, generative AI, LLMs, RAG and payments. See the resume.',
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
        paragraphs: ['I lead the Cross domain, with four pods: Artificial Intelligence (WOZ), integrations and automation, Meta and channels. I own vision, product strategy, roadmap and go-to-market (GTM) at a B2B conversational customer service SaaS and official Meta BSP.'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Delivered the Conversation Orchestration API and WhatsApp Payments (in-chat payments), which earned **US$100,000** in incentives from Meta.',
              'Led the development of the AI platform: a conversational assistant that builds, optimizes and tests multi-agents, with multi-LLM, model routing by complexity, follow-up and AI governance with quality metrics, observability and LGPD (Brazil’s data protection law).',
              'Developed AI conversation analytics: groups conversations by topic (clustering), classifies them and identifies customer sentiment. The summary, with contact reason and next steps, becomes the agent’s memory in the next interaction.',
              'Led the implementation of RCS and Telegram on the omnichannel platform, for outbound and conversational messaging.',
              'Drive the AI engine forward with reranking and hybrid search, fine-tuning, A/B testing of prompts and models and human-in-the-loop.',
            ],
          },
        ],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (LWSA group)',
        location: 'São Paulo – SP (hybrid)',
        period: 'Jan/2026 – Aug/2026',
        paragraphs: ['Led the Artificial Intelligence, Integrations and Automation squad, responsible for WOZ, the generative AI agent engine, and developed four AI agents in production.'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'WOZ 4: designed the new generation of the engine, replacing a pipeline of chained micro-prompts (intent classification, data collection, search and answer) with a single prompt, native tool calling (function calling), RAG with embeddings and a vector database, context engineering, guardrails and session memory. **+30 p.p.** in resolution rate and a **35%** reduction in the product’s monthly cost.',
              'SDR agent for education: from the Meta campaign lead to the university entrance exam enrollment, with pre-qualification, follow-up and the conversion sent back through the Conversions API. **+19%** enrollments and an average of **1,000 conversations a day**.',
              'Post-sale agent for retail, integrated with VTEX: duplicate bank slips, invoices, payment status, tracking and ticket creation from the order. NPS **+85** and **+50%** E2E (end-to-end) resolution.',
              'Shopping agent for retail: a concierge that recommends products based on the customer’s request and builds the cart from their choices and quantities.',
              'SDR agent for lead pre-qualification, integrated with HubSpot: logs the deal in the CRM, checks availability, books the meeting and hands a structured summary to the consultant.',
              'Automated tasks: evolved the feature so the agent identifies intents, collects data in the conversation and integrates with any external system through APIs.',
              'CDP: delivered the internal Customer Data Platform, with a scoring engine.',
            ],
          },
        ],
      },
      {
        role: 'Head of Product',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        paragraphs: ['Owned product strategy for the digital and omnichannel channels (e-commerce, app, physical stores, POS and telesales) of Brazil’s largest machinery and tools e-commerce. Led **14 people** (PMs, POs and UX/UI Designers), with an OKR-driven roadmap and CAPEX and OPEX management.'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'CRM on WhatsApp: led the rollout of abandoned cart recovery, with **5 p.p.** conversion and **+400%** revenue.',
              'B2B credit: led the development of the in-house credit engine, which increased B2B sales by **30%**.',
              'Payments: led the refactoring of the e-commerce payment flow, with **+5 p.p.** in credit card payments and **R$ 1.2 million** less in chargebacks.',
              'AI catalog: led the creation of the product data sheet that classifies products and extracts and standardizes data, with **R$ 900,000 per year** in savings and **28%** less registration time.',
              'Conversational AI: led the launch of the NLP and generative AI assistant on product pages, with **+5 p.p.** conversion to cart.',
              'AI-powered reviews: led the launch of reviews with photos, videos and AI-generated summaries, with **+316%** reviews per month.',
              'Martech: led the unification of cross-channel data, with a **10%** reduction in marketing costs.',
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
              'Fraud prevention: led the anti-fraud strategy, with a **52%** reduction in chargebacks approved by manual review and a **0.1 p.p.** reduction in the annual chargeback rate.',
              'Reconciliation: led the teams that raised receivables reconciliation from **50% to 84%**.',
              'Consolidated the financial products area, bringing together payments, processes and teams, and drove the roadmap of the company’s B2B ERP (BSeller).',
            ],
          },
        ],
      },
      {
        role: 'CPO (Chief Product Officer)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        paragraphs: ['Directed Mais TODOS’ digital portfolio, closely tied to Cartão de TODOS and intersecting with the group’s other business units. Became CPO in less than two years and built the product organization from scratch, with **25 people** (PMs, POs, QA, UX, UI, UX Writing and UX Research).'],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'SuperApp: led the creation of the Cartão de TODOS B2C wallet, from zero to **5 million users**, integrated with the healthcare ERP, with more than **500,000** appointments booked per month, lab results, over **R$ 200k** per month in membership fees recovered in the app, and a base of **20 million** beneficiaries.',
              'Payments: led the creation of the payment gateway from scratch, PCI-DSS certified, and of the subscription recurring billing engine, which processes **10-digit amounts per year**.',
              'Cashback and loyalty: led the merchant platform, with closed-loop cashback (over **R$ 2 million** in cashback generated per month), private label and POS, connected through APIs to partners such as Raia Drogasil, Ultragaz and TIM.',
              'Credit and banking: led the credit engine connected to multiple partners, financing dental and medical procedures, clinics and franchises (about **R$ 10 million per year**), and **2 digital banks**, personal and business, built from scratch via BaaS (Banking as a Service).',
              'B2B and B2B2C portals: led the portals where merchants and business units buy products and services, and steered the portfolio with the C-Level in technology, marketing, operations and sales.',
            ],
          },
        ],
      },
      {
        role: 'Head of Product',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Took the startup from 0 to 1, from ideation to market: the foundation for growth from **zero to 7 digits** in revenue in 2 years.',
              'Hired and led the product team, structured the discovery and delivery pipeline and implemented satisfaction metrics (CSAT and NPS).',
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
              'Defined the product vision and ran product discovery and lean inception, aligning business and agile teams.',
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
              'Ran end-to-end software projects (scope, schedule, budget, risk and quality) for the industrial, food, gas, security and healthcare segments, with clients such as PifPaf, Promed and Gasox.',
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
              'Designed custom modules for each client and coordinated testing, acceptance and delivery.',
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
        title: 'AI agent that quotes medicines with 20+ suppliers and places the order',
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
        key: 'boacha',
        title: 'Immersive website with 3D products and reseller lead capture',
        alt: 'Opening screen of the Produtos Boachá website, with an acerola popsicle and the slogan Onde a fruta é fruta',
        summary:
          'Website for Produtos Boachá, a maker of popsicles, ice cream, açaí and fruit pulps in Ipaba, Brazil, created with AI support from visuals to code. Live at produtosboacha.com.br.',
        challenge:
          'Present dozens of flavors across several product lines, receive reseller and party requests, and make the brand easy to find in search engines and AI assistants.',
        solution:
          'A static website with 3D popsicles, carousels by product line, a PDF catalog, one page per line and three forms: contact, reselling with a freezer, and parties. Structured data, a sitemap and llms.txt make the content readable to search engines and AI assistants.',
        results: [
          'In production at produtosboacha.com.br',
          '10 pages, with 46 popsicle flavors and 5 mini paletas organized by line',
          '19 frequently asked questions also published as structured data',
          'Hosted on GitHub Pages, with no server',
        ],
        tags: ['Generative AI', 'Corporate website', 'SEO', 'GEO', 'Structured data', 'GitHub Pages'],
      },
      {
        key: 'voos',
        title: 'Travel agent that hunts down cheap flights and takes you straight to booking',
        alt: 'Dashboard of the flight monitor from Ribeirão Preto',
        summary:
          'A dashboard that tracks, 3 times a day, fares from Ribeirão Preto (RAO) to 28 destinations in Brazil, with a calendar for planned trip dates and price drop alerts.',
        challenge:
          'Finding cheap fares from a regional airport means searching Google Flights destination by destination and date by date every day, with no history to tell whether a price is good.',
        solution:
          'A Python collector that uses Google Flights Explore, stores price history by destination and date, and publishes a dashboard with the lowest fare per destination in 7, 15 and 30 day windows, calendars for the trip dates in focus and alerts when prices drop.',
        results: [
          'From zero to live in one day, built with AI assistance',
          '28 destinations and the next 30 days checked 3 times a day',
          'Runs for free on GitHub Actions and GitHub Pages, no server',
          'Dashboard on my own domain',
        ],
        tags: ['Python', 'GitHub Actions', 'GitHub Pages', 'Google Flights', 'Automation', 'Data'],
      },
      {
        key: 'danfe',
        title: 'Free API that instantly turns Brazilian e-invoice XML into a PDF with a public link',
        alt: 'Cover of the NF-e XML to PDF case',
        summary:
          'Free tool and public API that converts NF-e XML into a DANFE PDF with a public URL — no signup, no API key and no per-document cost.',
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
          'Inference cost optimization',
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
          'Event-driven architecture',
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
