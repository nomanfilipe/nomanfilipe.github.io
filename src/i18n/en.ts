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
        paragraphs: [
          'B2B conversational customer service SaaS and official Meta BSP. Since September, with a broader scope, I lead the entire Cross domain: on top of Artificial Intelligence (WOZ), integrations and automation, the Meta and Channels pods.',
        ],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Led the creation of the AI platform with a conversational assistant that builds, optimizes and tests multi-agents, with HTTPS integrations, MCP Client and Server, follow-up, BYOK, multi-LLM and LLM routing by complexity.',
              'Drive the continuous improvement of the AI engine with reranking and hybrid search, fine-tuning, A/B testing of prompts and models and human-in-the-loop review.',
              'Developed AI conversation analytics: mining of every conversation, topic clustering, classification into categories and subcategories and flagging of the ones that need attention. At closing or handoff, it generates a summary with contact reason, sentiment analysis and next steps, used as agent memory in the customer’s next interaction.',
              'Delivered, in the Meta pod, the Conversation Orchestration API and WhatsApp Payments (in-chat payments), which earned US$100,000 in incentives from Meta. Also lead the Meta Business Agent project.',
              'Launched RCS and Telegram on the omnichannel platform, for outbound and conversational messaging.',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'Define product vision, product strategy and roadmap for the Cross domain: AI, integrations and automation, Meta and channels.',
              'Lead cross-functional pods of product, design and engineering, with go-to-market (GTM) and stakeholder management across Platform Engineering, Customer Success, Sales, Marketing, Support and the C-level.',
              'Structure AI governance: answer-quality metrics, LLM observability and data policy in compliance with LGPD (Brazil’s data protection law).',
            ],
          },
        ],
        tags: ['AI/ML', 'AI Agents', 'LLM', 'MCP', 'SaaS', 'Integrations', 'Automation', 'WhatsApp'],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (LWSA group)',
        location: 'São Paulo – SP (hybrid)',
        period: 'Jan/2026 – Aug/2026',
        paragraphs: [
          'Led the Artificial Intelligence, Integrations and Automation squad, responsible for WOZ, the AI agent engine.',
        ],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Designed and led WOZ 4, the new generation of the LLM-based AI agent engine: replaced a chain of micro-prompts (intent classifier, collection, search and answer) with a single-prompt architecture with native tool calling (function calling), RAG with embeddings and a vector database, guardrails and stateful session memory. Result: +30 p.p. in conversation resolution rate and a 35% reduction in the product’s monthly cost.',
              'Evolved the automated tasks, in which the agent collects data in the conversation and queries external systems through APIs.',
              'Led the build of the internal CDP (Customer Data Platform), with a scoring and customer segmentation engine.',
            ],
          },
        ],
        tags: ['AI/ML', 'AI Agents', 'LLM', 'RAG', 'Tool calling', 'CDP'],
      },
      {
        role: 'Head of Product (Group Product Manager)',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        paragraphs: [
          'Brazil’s largest machinery and tools e-commerce, with an omnichannel operation: website, app, physical stores, POS and telesales. Took over the position after five months as Product Manager.',
        ],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Launched a conversational AI assistant with NLP and generative AI: +5 p.p. conversion from product page to cart.',
              'Led the refactoring of the e-commerce payment flow: +5 p.p. in credit card payments and R$ 1.2 million less in chargebacks (2024 to 2025).',
              'Implemented abandoned cart recovery via WhatsApp (CRM): 5 p.p. conversion and +400% revenue.',
              'Built an AI product data sheet that classifies products and extracts and standardizes catalog data: R$ 900k saved per year on a third-party solution and 28% less time to register products.',
              'Developed an in-house credit engine that grew B2B sales by 30%.',
              'Launched product reviews with photos, videos and AI-generated summaries: +316% reviews per month.',
              'Led the Martech project that unified the company’s cross-channel data: 10% reduction in marketing costs.',
              'Structured project and product governance: processes, rituals, metrics, goals and investment management (CAPEX and OPEX).',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'Defined product strategy and roadmap for the digital channels, from conception to launch and continuous optimization, aligned with business goals.',
              'Led a 14-person team (Product Managers, Product Owners and UX/UI Designers), covering people management and roadmap execution.',
              'Translated retail customer needs into the roadmap and broke strategic goals (OKRs) down into initiatives and KPIs, prioritized by impact on conversion, sales and customer experience.',
              'Ran product discovery with market data, consumer behavior and performance metrics to identify innovation opportunities.',
              'Handled stakeholder management across technology, marketing, operations and sales throughout the development lifecycle.',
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
            title: 'Key achievements',
            items: [
              'Implemented the fraud prevention and mitigation strategy: 52% reduction in chargebacks approved by manual review.',
              'Coordinated cross-functional teams to reduce losses and raise receivables reconciliation from 50% to 84%.',
              'Reduced chargebacks by 0.1 p.p. per year.',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'Led the consolidation and integration of the financial products area, bringing together payments, processes and teams.',
              'Managed the backlog and roadmap of the company’s B2B ERP (BSeller, JV with PetLove), prioritized by risk, business goals and user needs.',
              'Bridged technology and business, with stakeholder management and strategic alignment.',
            ],
          },
        ],
        tags: ['Product Management', 'Payments', 'Fraud Prevention', 'ERP'],
      },
      {
        role: 'CPO (Director of Products)',
        company: 'Mais TODOS (Cartão de TODOS Group)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        paragraphs: [
          'Technology startup of the Cartão de TODOS Group. Became CPO (Chief Product Officer) in less than two years with the group, after serving as Product Manager and Head of Product, and owned the entire digital product line.',
        ],
        groups: [
          {
            title: 'Key achievements',
            items: [
              'Led the creation of the Cartão de TODOS SuperApp (B2C wallet), from zero to more than 5 million users and 20 million beneficiaries, within the group’s new technology ecosystem, integrated with the ERP and the business units.',
              'Integrated the app with the medical clinics’ healthcare ERP: more than 500,000 appointments booked per month and digital exam results.',
              'Connected the platform through APIs to partners such as Raia Drogasil, Ultragaz, TIM and AWIN and built the merchant platform, with closed-loop cashback, private label and POS across the network.',
              'Developed a PCI-DSS certified payment gateway and a smart recurring payments engine, which processes 10-digit amounts per year.',
              'Developed a B2C credit engine connected to multiple partners for medical and dental procedures (~R$ 10 million per year).',
              'Developed digital banks for individuals and companies through BaaS (Banking as a Service), integrated with the payments ecosystem.',
              'Delivered B2B and B2B2C portals for merchants and business units to purchase products and services.',
            ],
          },
          {
            title: 'Responsibilities',
            items: [
              'Built and led the product organization, with 25 people (Product Managers, Product Owners, QA, UX, UI, UX Writing and UX Research), with talent development and a high-performance culture.',
              'Defined vision, strategy and roadmap for the digital product portfolio: B2C app, digital banks, gateway, payments engine and B2B portals.',
              'Ran C-level strategic meetings with technology, marketing, operations and sales.',
              'Managed the full product lifecycle, with market and consumer behavior analysis to identify trends and differentiation opportunities.',
            ],
          },
        ],
        tags: ['Leadership', 'SuperApp', 'Gateway', 'Healthcare', 'Fintech'],
      },
      {
        role: 'Head of Product (Group Product Manager)',
        company: 'Mais TODOS (Cartão de TODOS Group)',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Key achievements and responsibilities',
            items: [
              'Took the startup from 0 to 1: created and launched the first products, from ideation to market, the foundation for growth from zero to 7-digit revenue in 2 years.',
              'Hired and led the product team and set up the discovery and delivery pipeline, focused on the customer journey and the omnichannel experience.',
              'Defined personalization, loyalty and customer satisfaction strategies (Customer Experience).',
              'Implemented engagement and satisfaction metrics (F4P, CSAT and NPS) to guide continuous improvement.',
              'Fostered a customer-centric culture and data-driven decisions, with qualitative and quantitative insights.',
            ],
          },
        ],
        tags: ['Startup', '0 to 1', 'Product Discovery', 'Growth'],
      },
      {
        role: 'Product Manager',
        company: 'Cartão de TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Feb/2019 – Sep/2019',
        groups: [
          {
            title: 'Key achievements and responsibilities',
            items: [
              'Defined the product vision, aligned with customer needs and strategic goals.',
              'Managed and prioritized the backlog, refining requirements with the development and design teams.',
              'Ran product discovery and lean inception to support strategic business decisions.',
              'Handled stakeholder management and expectation alignment between business and agile teams.',
              'Ensured quality criteria, business value and user satisfaction, from delivery to customer adoption.',
            ],
          },
        ],
        tags: ['Product Management', 'Backlog', 'Discovery', 'Stakeholder Management'],
      },
      {
        role: 'Technology Project Manager',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2016 – Dec/2018',
        groups: [
          {
            title: 'Key achievements and responsibilities',
            items: [
              'Managed technology projects end to end, meeting deadline, budget and quality targets.',
              'Served the industrial, food, gas, security and healthcare segments, with clients such as PifPaf, Promed and Gasox.',
              'Defined scope, schedule and risk management, with mitigation plans.',
              'Handled stakeholder management and client relationships.',
            ],
          },
        ],
        tags: ['Project Management', 'B2B', 'Healthcare', 'CRM', 'B2B2C Portals', 'Industrial'],
      },
      {
        role: 'Systems Analyst',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Jan/2015 – Dec/2015',
        groups: [
          {
            title: 'Key achievements and responsibilities',
            items: [
              'Performed systems analysis, optimized workflows and designed custom software modules for each client.',
              'Coordinated testing, acceptance and on-schedule delivery of features.',
            ],
          },
        ],
        tags: ['Systems Analysis', 'Testing', 'Acceptance'],
      },
      {
        role: 'Requirements Analyst',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Apr/2014 – Dec/2014',
        groups: [
          {
            title: 'Key achievements and responsibilities',
            items: [
              'Gathered client needs and turned them into requirements and scope for the development team.',
            ],
          },
        ],
        tags: ['Requirements', 'Scope', 'B2B'],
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
        name: 'Artificial intelligence and agents',
        items: [
          'Generative AI (GenAI)',
          'LLMs (Large Language Models)',
          'AI Agents',
          'Agentic AI',
          'Multi-agent systems',
          'Agent orchestration',
          'Agentic workflows',
          'Workflow automation',
          'No-code and low-code platforms',
          'Conversational AI',
          'AI conversation analytics',
          'Sentiment analysis',
          'Text clustering and classification',
          'AI summarization',
          'Agent memory',
          'RAG (Retrieval-Augmented Generation)',
          'Embeddings',
          'Vector databases',
          'Semantic search',
          'Hybrid search',
          'Reranking',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol) Client and Server',
          'Prompt Engineering',
          'Context Engineering',
          'Agent and model evaluation (evals)',
          'A/B testing of prompts and models',
          'Guardrails',
          'Human-in-the-loop (HITL)',
          'Fine-tuning',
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
          'Conversational payments',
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
    text: 'I enjoy exchanging ideas about product, AI agents and digital projects. Reach me wherever you prefer.',
    email: 'Email',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
  },
  footer: { rights: 'All rights reserved.', rss: 'Blog RSS' },
};

export default en;
