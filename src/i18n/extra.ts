// Conteúdo das partes novas do site (pipeline, resumo, FAQ, currículo em texto e busca), por idioma.
import type { Lang } from './shared';

export type Extra = {
  pipeline: { label: string; stages: { title: string; text: string }[]; results: string };
  summary: { title: string; text: string; facts: { label: string; value: string }[] };
  faq: { title: string; intro: string; items: { q: string; a: string }[] };
  cv: {
    nav: string;
    title: string;
    description: string;
    intro: string;
    print: string;
    download: string;
    back: string;
    summaryTitle: string;
    summary: string;
    experienceTitle: string;
    educationTitle: string;
    certsTitle: string;
    coursesTitle: string;
    skillsTitle: string;
    toolsTitle: string;
    languagesTitle: string;
    location: string;
  };
  palette: {
    open: string;
    placeholder: string;
    empty: string;
    hint: string;
    go: string;
    cvPdf: string;
    cvText: string;
    blog: string;
    theme: string;
    linkedin: string;
    whatsapp: string;
  };
  heroNote: string;
};

const pt: Extra = {
  pipeline: {
    label: 'Como eu trabalho',
    stages: [
      { title: 'Visão', text: 'Estratégia, OKRs e portfólio de produto' },
      { title: 'Cliente', text: 'Discovery, dados e jornada de ponta a ponta' },
      { title: 'Execução', text: 'Agentes de IA, automação e delivery em escala' },
    ],
    results: 'Resultados',
  },
  summary: {
    title: 'Em resumo',
    text: 'Luiz Filipe Noman é AI Product Lead e Group Product Manager, com mais de 15 anos liderando produtos digitais de alta complexidade em SaaS conversacional, fintech e varejo omnichannel. Hoje lidera o domínio Cross da Octadesk (LWSA): o WOZ, motor de agentes de IA, as integrações e automações, os novos canais e os dados. Já estruturou operações de produto do zero e liderou times de até 25 pessoas.',
    facts: [
      { label: 'Função atual', value: 'Product Lead na Octadesk (LWSA), desde jan/2026' },
      { label: 'Especialidades', value: 'Agentes de IA e IA generativa, SaaS conversacional, pagamentos e crédito, dados e CDP, e-commerce' },
      { label: 'Trajetória', value: '15+ anos, 40+ projetos liderados, 5M+ usuários impactados' },
      { label: 'Formação', value: 'Pós em IA (UFV), MBA em IA e Data Science (PUC-RS), Sistemas de Informação (UFVJM)' },
      { label: 'Localização', value: 'Bebedouro – SP, Brasil' },
      { label: 'Idiomas', value: 'Português (nativo), inglês e espanhol (intermediário)' },
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    intro: 'Respostas diretas sobre a minha trajetória.',
    items: [
      {
        q: 'Quem é Luiz Filipe Noman?',
        a: 'AI Product Lead e Group Product Manager brasileiro, com mais de 15 anos em produtos digitais de SaaS conversacional, fintech e varejo omnichannel. Hoje é Product Lead na Octadesk (grupo LWSA), onde lidera o WOZ, motor de agentes de IA, além de integrações, automações, novos canais e dados.',
      },
      {
        q: 'Qual é a especialidade dele?',
        a: 'Produto com IA: concepção e escala de motores de agentes conversacionais (como o WOZ 4, com tool-calling nativo e memória de sessão), automação, dados e CDP, pagamentos e crédito, sempre ligando estratégia, discovery e execução a métricas de negócio.',
      },
      {
        q: 'Quais resultados ele já entregou?',
        a: '+30 p.p. na resolução de conversas e redução de 30% no custo mensal com o WOZ 4 (Octadesk); um SuperApp criado do zero que passou de 5 milhões de usuários (Cartão de TODOS); +316% em avaliações de produtos por mês e R$ 900 mil por ano economizados com IA (Loja do Mecânico).',
      },
      {
        q: 'Onde ele trabalha hoje?',
        a: 'Na Octadesk, empresa do grupo LWSA e BSP oficial da Meta, como Product Lead do domínio Cross desde janeiro de 2026.',
      },
      {
        q: 'Quais certificações ele tem?',
        a: 'PMP e CAPM (PMI), SAFe 6 Agilist, CSPO (Scrum Alliance), PSM I (Scrum.org), Flight Levels (FLSA e FL2D), UX-PM Level 1, F4P (Kanban University), ISO/IEC 27001 ISFS e DevOps Professional (EXIN).',
      },
      {
        q: 'Como entrar em contato?',
        a: 'Pelo LinkedIn (linkedin.com/in/filipenoman), pelo WhatsApp +55 16 99271-2512 ou pelo e-mail da seção Contato. O currículo completo, em texto, está em filipenoman.com.br/cv/.',
      },
    ],
  },
  cv: {
    nav: 'Currículo',
    title: 'Currículo | Luiz Filipe Noman | AI Product Lead',
    description: 'Currículo de Luiz Filipe Noman em texto: AI Product Lead e Group Product Manager com 15+ anos em SaaS conversacional, fintech e varejo.',
    intro: 'Versão em texto, fácil de ler por pessoas e por sistemas de recrutamento (ATS). Use o botão para imprimir ou salvar em PDF.',
    print: 'Imprimir ou salvar em PDF',
    download: 'Baixar PDF original',
    back: 'Voltar ao site',
    summaryTitle: 'Resumo profissional',
    summary:
      'AI Product Lead com mais de 15 anos de experiência liderando projetos e produtos digitais de alta complexidade em fintech, varejo omnichannel e SaaS conversacional. Expertise na concepção, implementação e escala de motores de agentes conversacionais de IA, soluções de crédito e de pagamentos, plataformas de dados, integrações e automações. Background técnico sólido e histórico comprovado na estruturação de operações de produto do zero, liderando times multidisciplinares de até 25 pessoas, e na entrega de resultados de negócio em ambientes de alto volume e alta complexidade.',
    experienceTitle: 'Experiência profissional',
    educationTitle: 'Formação acadêmica',
    certsTitle: 'Certificações',
    coursesTitle: 'Cursos',
    skillsTitle: 'Competências',
    toolsTitle: 'Ferramentas',
    languagesTitle: 'Idiomas',
    location: 'Bebedouro – SP, Brasil',
  },
  palette: {
    open: 'Buscar',
    placeholder: 'Ir para uma seção, baixar o CV, trocar idioma…',
    empty: 'Nada encontrado. Tente "cv", "blog" ou "cases".',
    hint: 'Atalho: Ctrl K ou /',
    go: 'Ir para',
    cvPdf: 'Baixar currículo (PDF)',
    cvText: 'Abrir currículo em texto (ATS)',
    blog: 'Ler o blog',
    theme: 'Alternar tema claro/escuro',
    linkedin: 'Abrir LinkedIn',
    whatsapp: 'Conversar no WhatsApp',
  },
  heroNote: 'Disponível para conversas sobre produto, IA e projetos digitais.',
};

const en: Extra = {
  pipeline: {
    label: 'How I work',
    stages: [
      { title: 'Vision', text: 'Strategy, OKRs and product portfolio' },
      { title: 'Customer', text: 'Discovery, data and the end-to-end journey' },
      { title: 'Execution', text: 'AI agents, automation and delivery at scale' },
    ],
    results: 'Results',
  },
  summary: {
    title: 'In short',
    text: 'Luiz Filipe Noman is an AI Product Lead and Group Product Manager with 15+ years leading complex digital products in conversational SaaS, fintech and omnichannel retail. He currently leads the Cross domain at Octadesk (LWSA): WOZ, the AI agent engine, integrations and automations, new channels and data. He has built product operations from scratch and led teams of up to 25 people.',
    facts: [
      { label: 'Current role', value: 'Product Lead at Octadesk (LWSA), since Jan/2026' },
      { label: 'Expertise', value: 'AI agents and generative AI, conversational SaaS, payments and credit, data and CDP, e-commerce' },
      { label: 'Track record', value: '15+ years, 40+ led projects, 5M+ impacted users' },
      { label: 'Education', value: 'Postgraduate in AI (UFV), MBA in AI and Data Science (PUC-RS), Information Systems (UFVJM)' },
      { label: 'Location', value: 'Bebedouro – SP, Brazil' },
      { label: 'Languages', value: 'Portuguese (native), English and Spanish (intermediate)' },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    intro: 'Straight answers about my career.',
    items: [
      {
        q: 'Who is Luiz Filipe Noman?',
        a: 'A Brazilian AI Product Lead and Group Product Manager with 15+ years in digital products across conversational SaaS, fintech and omnichannel retail. He is currently Product Lead at Octadesk (LWSA group), where he leads WOZ, the AI agent engine, plus integrations, automations, new channels and data.',
      },
      {
        q: 'What is his expertise?',
        a: 'AI products: designing and scaling conversational agent engines (such as WOZ 4, with native tool calling and session memory), automation, data and CDP, payments and credit, always tying strategy, discovery and execution to business metrics.',
      },
      {
        q: 'What results has he delivered?',
        a: '+30 p.p. in conversation resolution and a 30% cut in monthly cost with WOZ 4 (Octadesk); a SuperApp built from scratch that passed 5 million users (Cartão de TODOS); +316% product reviews per month and R$ 900k saved per year with AI (Loja do Mecânico).',
      },
      {
        q: 'Where does he work now?',
        a: 'At Octadesk, part of the LWSA group and an official Meta BSP, as Product Lead of the Cross domain since January 2026.',
      },
      {
        q: 'Which certifications does he hold?',
        a: 'PMP and CAPM (PMI), SAFe 6 Agilist, CSPO (Scrum Alliance), PSM I (Scrum.org), Flight Levels (FLSA and FL2D), UX-PM Level 1, F4P (Kanban University), ISO/IEC 27001 ISFS and DevOps Professional (EXIN).',
      },
      {
        q: 'How can I get in touch?',
        a: 'On LinkedIn (linkedin.com/in/filipenoman), on WhatsApp +55 16 99271-2512 or by the email in the Contact section. The full text resume is at filipenoman.com.br/en/cv/.',
      },
    ],
  },
  cv: {
    nav: 'Resume',
    title: 'Resume | Luiz Filipe Noman | AI Product Lead',
    description: 'Text resume of Luiz Filipe Noman: AI Product Lead and Group Product Manager with 15+ years in conversational SaaS, fintech and retail.',
    intro: 'Plain-text version, easy to read for people and applicant tracking systems (ATS). Use the button to print or save as PDF.',
    print: 'Print or save as PDF',
    download: 'Download original PDF (Portuguese)',
    back: 'Back to the site',
    summaryTitle: 'Professional summary',
    summary:
      'AI Product Lead with 15+ years of experience leading highly complex digital projects and products in fintech, omnichannel retail and conversational SaaS. Expertise in designing, implementing and scaling conversational AI agent engines, credit and payment solutions, data platforms, integrations and automations. Solid technical background and a proven track record of building product operations from scratch, leading multidisciplinary teams of up to 25 people and delivering business results in high-volume, high-complexity environments.',
    experienceTitle: 'Professional experience',
    educationTitle: 'Education',
    certsTitle: 'Certifications',
    coursesTitle: 'Courses',
    skillsTitle: 'Skills',
    toolsTitle: 'Tools',
    languagesTitle: 'Languages',
    location: 'Bebedouro – SP, Brazil',
  },
  palette: {
    open: 'Search',
    placeholder: 'Jump to a section, download the resume, switch language…',
    empty: 'Nothing found. Try "cv", "blog" or "cases".',
    hint: 'Shortcut: Ctrl K or /',
    go: 'Go to',
    cvPdf: 'Download resume (PDF)',
    cvText: 'Open text resume (ATS)',
    blog: 'Read the blog',
    theme: 'Toggle light/dark theme',
    linkedin: 'Open LinkedIn',
    whatsapp: 'Chat on WhatsApp',
  },
  heroNote: 'Open to conversations about product, AI and digital projects.',
};

const es: Extra = {
  pipeline: {
    label: 'Cómo trabajo',
    stages: [
      { title: 'Visión', text: 'Estrategia, OKRs y portafolio de producto' },
      { title: 'Cliente', text: 'Discovery, datos y journey de punta a punta' },
      { title: 'Ejecución', text: 'Agentes de IA, automatización y delivery a escala' },
    ],
    results: 'Resultados',
  },
  summary: {
    title: 'En resumen',
    text: 'Luiz Filipe Noman es AI Product Lead y Group Product Manager, con más de 15 años liderando productos digitales de alta complejidad en SaaS conversacional, fintech y retail omnicanal. Hoy lidera el dominio Cross de Octadesk (LWSA): WOZ, el motor de agentes de IA, las integraciones y automatizaciones, los nuevos canales y los datos. Ha estructurado operaciones de producto desde cero y liderado equipos de hasta 25 personas.',
    facts: [
      { label: 'Rol actual', value: 'Product Lead en Octadesk (LWSA), desde ene/2026' },
      { label: 'Especialidades', value: 'Agentes de IA e IA generativa, SaaS conversacional, pagos y crédito, datos y CDP, e-commerce' },
      { label: 'Trayectoria', value: '15+ años, 40+ proyectos liderados, 5M+ usuarios impactados' },
      { label: 'Formación', value: 'Posgrado en IA (UFV), MBA en IA y Data Science (PUC-RS), Sistemas de Información (UFVJM)' },
      { label: 'Ubicación', value: 'Bebedouro – SP, Brasil' },
      { label: 'Idiomas', value: 'Portugués (nativo), inglés y español (intermedio)' },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    intro: 'Respuestas directas sobre mi trayectoria.',
    items: [
      {
        q: '¿Quién es Luiz Filipe Noman?',
        a: 'AI Product Lead y Group Product Manager brasileño, con más de 15 años en productos digitales de SaaS conversacional, fintech y retail omnicanal. Hoy es Product Lead en Octadesk (grupo LWSA), donde lidera WOZ, el motor de agentes de IA, además de integraciones, automatizaciones, nuevos canales y datos.',
      },
      {
        q: '¿Cuál es su especialidad?',
        a: 'Producto con IA: concepción y escala de motores de agentes conversacionales (como WOZ 4, con tool-calling nativo y memoria de sesión), automatización, datos y CDP, pagos y crédito, siempre conectando estrategia, discovery y ejecución con métricas de negocio.',
      },
      {
        q: '¿Qué resultados ha entregado?',
        a: '+30 p.p. en la resolución de conversaciones y reducción del 30% en el costo mensual con WOZ 4 (Octadesk); un SuperApp creado desde cero que superó los 5 millones de usuarios (Cartão de TODOS); +316% en evaluaciones de productos por mes y R$ 900 mil ahorrados por año con IA (Loja do Mecânico).',
      },
      {
        q: '¿Dónde trabaja hoy?',
        a: 'En Octadesk, empresa del grupo LWSA y BSP oficial de Meta, como Product Lead del dominio Cross desde enero de 2026.',
      },
      {
        q: '¿Qué certificaciones tiene?',
        a: 'PMP y CAPM (PMI), SAFe 6 Agilist, CSPO (Scrum Alliance), PSM I (Scrum.org), Flight Levels (FLSA y FL2D), UX-PM Level 1, F4P (Kanban University), ISO/IEC 27001 ISFS y DevOps Professional (EXIN).',
      },
      {
        q: '¿Cómo ponerse en contacto?',
        a: 'Por LinkedIn (linkedin.com/in/filipenoman), por WhatsApp +55 16 99271-2512 o por el email de la sección Contacto. El CV completo, en texto, está en filipenoman.com.br/es/cv/.',
      },
    ],
  },
  cv: {
    nav: 'CV',
    title: 'CV | Luiz Filipe Noman | AI Product Lead',
    description: 'CV de Luiz Filipe Noman en texto: AI Product Lead y Group Product Manager con 15+ años en SaaS conversacional, fintech y retail.',
    intro: 'Versión en texto, fácil de leer para personas y para sistemas de reclutamiento (ATS). Usa el botón para imprimir o guardar en PDF.',
    print: 'Imprimir o guardar en PDF',
    download: 'Descargar PDF original (portugués)',
    back: 'Volver al sitio',
    summaryTitle: 'Resumen profesional',
    summary:
      'AI Product Lead con más de 15 años de experiencia liderando proyectos y productos digitales de alta complejidad en fintech, retail omnicanal y SaaS conversacional. Experiencia en la concepción, implementación y escala de motores de agentes conversacionales de IA, soluciones de crédito y pagos, plataformas de datos, integraciones y automatizaciones. Sólido background técnico e historial comprobado en la estructuración de operaciones de producto desde cero, liderando equipos multidisciplinarios de hasta 25 personas, y en la entrega de resultados de negocio en entornos de alto volumen y alta complejidad.',
    experienceTitle: 'Experiencia profesional',
    educationTitle: 'Formación académica',
    certsTitle: 'Certificaciones',
    coursesTitle: 'Cursos',
    skillsTitle: 'Competencias',
    toolsTitle: 'Herramientas',
    languagesTitle: 'Idiomas',
    location: 'Bebedouro – SP, Brasil',
  },
  palette: {
    open: 'Buscar',
    placeholder: 'Ir a una sección, descargar el CV, cambiar idioma…',
    empty: 'Nada encontrado. Prueba "cv", "blog" o "cases".',
    hint: 'Atajo: Ctrl K o /',
    go: 'Ir a',
    cvPdf: 'Descargar CV (PDF)',
    cvText: 'Abrir CV en texto (ATS)',
    blog: 'Leer el blog',
    theme: 'Cambiar tema claro/oscuro',
    linkedin: 'Abrir LinkedIn',
    whatsapp: 'Conversar por WhatsApp',
  },
  heroNote: 'Abierto a conversaciones sobre producto, IA y proyectos digitales.',
};

export const extra: Record<Lang, Extra> = { pt, en, es };
