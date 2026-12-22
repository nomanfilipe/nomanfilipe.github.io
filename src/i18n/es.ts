import type { Content } from './types';

const es: Content = {
  lang: 'es',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead | Agentes de IA y SaaS',
    description:
      'AI Product Lead y Head de Producto con 10+ años en SaaS, fintech, salud y e-commerce. Agentes de IA, LLMs, RAG y pagos. Mira el CV completo.',
  },
  nav: {
    experience: 'Experiencia',
    education: 'Formación',
    cases: 'AI Cases',
    skills: 'Habilidades',
    testimonials: 'Testimonios',
    blog: 'Blog',
    contact: 'Contacto',
  },
  ui: {
    menu: 'Menú',
    close: 'Cerrar',
    theme: 'Cambiar tema claro/oscuro',
    language: 'Idioma',
    showMore: 'Ver responsabilidades',
    showLess: 'Ocultar responsabilidades',
    skip: 'Saltar al contenido',
  },
  hero: {
    role: 'AI Product Lead | Head de Producto',
    headline: 'Conecto visión, cliente y ejecución para entregar resultados',
    intro:
      'Trabajo en la intersección entre IA agéntica y SaaS conversacional de alto volumen. Hoy lidero el dominio Cross en Octadesk (LWSA): IA, integraciones y automatizaciones, Meta y canales.',
    cv: 'Descargar CV',
    cases: 'Ver AI Cases',
    blog: 'Leer el blog',
    stats: [
      { value: '10+', label: 'años de experiencia' },
      { value: '5M+', label: 'usuarios impactados' },
      { value: '40+', label: 'proyectos liderados' },
    ],
    ledgerTitle: 'Algunos resultados',
    ledger: [
      { value: '+30 p.p.', label: 'en la tasa de resolución de conversaciones con WOZ 4', where: 'Octadesk' },
      { value: '−35%', label: 'en el costo mensual del producto WOZ', where: 'Octadesk' },
      { value: '5M+', label: 'usuarios en el SuperApp Cartão de TODOS, creado desde cero', where: 'Mais TODOS' },
      { value: 'R$ 900 mil', label: 'ahorrados por año con una ficha técnica propia hecha con IA', where: 'Loja do Mecânico' },
      { value: '+316%', label: 'en evaluaciones de productos por mes', where: 'Loja do Mecânico' },
    ],
  },
  experience: {
    title: 'Experiencia profesional',
    items: [
      {
        role: 'AI Domain Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Sep/2026 – Actual',
        paragraphs: [
          'SaaS B2B de atención conversacional y BSP oficial de Meta. Desde septiembre, con un alcance mayor, lidero todo el dominio Cross: además de Inteligencia Artificial (WOZ), integraciones y automatizaciones, los pods Meta y Canales.',
        ],
        groups: [
          {
            title: 'Principales logros y resultados',
            items: [
              'Lideré la creación de la plataforma de IA con asistente conversacional que crea, optimiza y prueba multiagentes, con integraciones HTTPS, MCP Client y Server, follow-up, BYOK, multi-LLM y enrutamiento de LLMs por complejidad.',
              'Conduzco la evolución continua del motor de IA con reranking y búsqueda híbrida, fine-tuning, pruebas A/B de prompts y modelos y human-in-the-loop (revisión humana).',
              'Desarrollé el análisis de conversaciones con IA (conversation analytics): minería de todas las conversaciones, clusterización por tema, clasificación en categorías y subcategorías y alerta de las que necesitan atención. Al cierre o en la transferencia, genera un resumen con motivo del contacto, análisis de sentimiento y próximos pasos, usado como memoria del agente en la siguiente interacción.',
              'Entregué, en el pod Meta, la Conversation Orchestration API (orquestación de conversaciones) y WhatsApp Payments (pago dentro de la conversación), que generaron US$ 100 mil en incentivos de Meta. También lidero el proyecto de Meta Business Agent.',
              'Lancé RCS y Telegram en la plataforma omnicanal, con envíos masivos y atención conversacional.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Defino visión, estrategia de producto y roadmap del dominio Cross.',
              'Lidero pods multidisciplinarios de producto, diseño e ingeniería, con go-to-market (GTM) y gestión de stakeholders en Ingeniería de Plataforma, Customer Success, Ventas, Marketing, Soporte y C-Level.',
              'Estructuro la gobernanza de IA: métricas de calidad, observabilidad de LLMs y política de datos (LGPD).',
            ],
          },
        ],
        tags: ['AI/ML', 'Agentes de IA', 'LLM', 'MCP', 'SaaS', 'Integraciones', 'Automatización', 'WhatsApp'],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Ene/2026 – Ago/2026',
        paragraphs: [
          'Lideré el squad de Inteligencia Artificial, Integraciones y Automatizaciones, responsable de WOZ, motor de agentes de IA.',
        ],
        groups: [
          {
            title: 'Principales logros y resultados',
            items: [
              'Diseñé y lideré WOZ 4, la nueva generación del motor de agentes de IA con LLMs: reemplacé una cadena de micro-prompts (clasificador de intención, recolección, búsqueda y respuesta) por una arquitectura de prompt único con tool calling nativo (function calling), RAG con embeddings y base de datos vectorial, guardrails y memoria de sesión stateful. Resultado: +30 p.p. en la tasa de resolución y reducción del 35% en el costo mensual del producto.',
              'Evolucioné las tareas automatizadas: el agente recopila datos en la conversación y consulta sistemas por API.',
              'Lideré la construcción del CDP (Customer Data Platform) interno, con motor de score y segmentación de clientes.',
            ],
          },
        ],
        tags: ['AI/ML', 'Agentes de IA', 'LLM', 'RAG', 'Tool calling', 'CDP'],
      },
      {
        role: 'Head de Producto (Group Product Manager)',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        paragraphs: [
          'Mayor e-commerce de máquinas y herramientas de Brasil, con operación omnicanal: sitio, app, tiendas físicas, PDV y televentas. Asumí la posición después de cinco meses como Product Manager.',
        ],
        groups: [
          {
            title: 'Principales logros y resultados',
            items: [
              'Lancé un asistente de IA conversacional con PLN (NLP) e IA generativa: +5 p.p. de conversión al carrito.',
              'Lideré la refactorización del flujo de pagos del e-commerce: +5 p.p. en tarjeta de crédito y R$ 1,2 millones menos en contracargos (de 2024 a 2025).',
              'Implementé la recuperación de carritos abandonados por WhatsApp (CRM): 5 p.p. de conversión y +400% de ingresos.',
              'Creé una ficha técnica con IA que clasifica productos, extrae y estandariza los datos del catálogo: ahorro de R$ 900 mil por año en una solución de terceros y 28% menos tiempo de registro.',
              'Desarrollé un motor de crédito propio que aumentó en 30% las ventas B2B.',
              'Lancé evaluaciones con fotos, videos y resúmenes generados por IA: +316% de evaluaciones por mes.',
              'Lideré el proyecto de Martech que unificó los datos cross-channel: −10% en los costos de marketing.',
              'Estructuré la gobernanza de proyectos y productos: procesos, rituales, métricas, objetivos y gestión de inversiones (CAPEX y OPEX).',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Definí la estrategia de producto y el roadmap de los canales digitales, de la concepción al lanzamiento y la optimización continua, alineados con las metas de negocio.',
              'Lideré un equipo de 14 personas (Product Managers, Product Owners y UX/UI Designers), con gestión de personas y ejecución de los roadmaps.',
              'Traduje las necesidades de los clientes del retail en roadmap y desglosé metas estratégicas (OKRs) en iniciativas y KPIs, priorizados por impacto en conversión, ventas y experiencia del cliente.',
              'Conduje product discovery con datos de mercado, comportamiento del consumidor y métricas de performance para identificar oportunidades de innovación.',
              'Gestioné los stakeholders de tecnología, marketing, operaciones y ventas en todo el ciclo de desarrollo.',
            ],
          },
        ],
        tags: ['Product Strategy', 'E-commerce', 'IA/ML', 'Payments', 'Martech'],
      },
      {
        role: 'Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Oct/2023 – Mar/2024',
        groups: [
          {
            title: 'Principales logros y resultados',
            items: [
              'Implementé la estrategia de prevención y mitigación de fraudes (antifraude): reducción del 52% en los contracargos aprobados por revisión manual.',
              'Coordiné equipos para reducir pérdidas y elevar la conciliación de cuentas por cobrar de 50% a 84%.',
              'Reduje los contracargos en 0,1 p.p. por año.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Lideré la consolidación e integración del área de productos financieros, uniendo pagos, procesos y equipos.',
              'Gestioné el backlog y el roadmap del ERP B2B de la compañía (BSeller, JV con PetLove), priorizados por riesgo, objetivos de negocio y necesidades de los usuarios.',
              'Actué como puente entre tecnología y negocio, con gestión de stakeholders y alineación estratégica.',
            ],
          },
        ],
        tags: ['Product Management', 'Payments', 'Fraud Prevention', 'ERP'],
      },
      {
        role: 'CPO (Director de Productos)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        paragraphs: [
          'Startup de tecnología del Grupo Cartão de TODOS. Llegué a CPO (Chief Product Officer) en menos de dos años en el grupo, tras actuar como Product Manager y Head de Producto, y respondí por todos los productos digitales.',
        ],
        groups: [
          {
            title: 'Principales logros y resultados',
            items: [
              'Lideré la creación del SuperApp Cartão de TODOS (wallet B2C), de cero a más de 5 millones de usuarios y 20 millones de beneficiarios, en el nuevo ecosistema tecnológico del grupo, integrado al ERP y a las unidades de negocio.',
              'Integré la app al ERP de salud de las clínicas: más de 500 mil citas agendadas por mes y resultados de exámenes.',
              'Conecté la plataforma por APIs a socios como Raia Drogasil, Ultragaz, TIM y AWIN y creé la plataforma de comercios, con cashback closed loop, private label y POS en toda la red.',
              'Desarrollé un gateway de pagos con certificación PCI-DSS y un motor de recurrencia inteligente, que transacciona valores de 10 dígitos por año.',
              'Desarrollé un motor de crédito B2C conectado a múltiples socios para procedimientos médicos y odontológicos (~R$ 10 millones por año).',
              'Desarrollé bancos digitales para personas y empresas vía BaaS (Banking as a Service), integrados al ecosistema de pagos.',
              'Entregué portales B2B y B2B2C para la compra de productos y servicios por comercios y unidades de negocio.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Estructuré y lideré el área de producto, con 25 personas (Product Managers, Product Owners, QA, UX, UI, UX Writing y UX Research), con desarrollo de talento y cultura de alto desempeño.',
              'Definí visión, estrategia y roadmap del portafolio de productos digitales: app B2C, bancos digitales, gateway, motor de pagos y portales B2B.',
              'Conduje reuniones estratégicas de C-Level con tecnología, marketing, operaciones y ventas.',
              'Gestioné el ciclo de vida completo de los productos, con análisis de mercado y de comportamiento del consumidor para identificar tendencias y oportunidades de diferenciación.',
            ],
          },
        ],
        tags: ['Leadership', 'SuperApp', 'Gateway', 'Healthcare', 'Fintech'],
      },
      {
        role: 'Head de Producto (Group Product Manager)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Principales logros y responsabilidades',
            items: [
              'Hice el 0 a 1 de la startup: creé y lancé los primeros productos, de la ideación al mercado, base del crecimiento de cero a 7 dígitos de facturación en 2 años.',
              'Contraté y lideré el equipo de producto y estructuré el flujo de discovery y delivery, con foco en el customer journey.',
              'Definí estrategias de personalización, fidelización y satisfacción del cliente (Customer Experience).',
              'Implanté métricas de engagement y satisfacción (F4P, CSAT y NPS) para orientar la mejora continua.',
              'Promoví una cultura centrada en el cliente y decisiones data-driven, con insights cualitativos y cuantitativos.',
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
            title: 'Principales logros y responsabilidades',
            items: [
              'Definí la visión de producto, alineada con las necesidades de los clientes y los objetivos estratégicos.',
              'Gestioné y prioricé el backlog, con refinamiento de requisitos junto a los equipos de desarrollo y diseño.',
              'Conduje product discovery y lean inception para apoyar decisiones estratégicas de negocio.',
              'Gestioné stakeholders y alineé expectativas entre negocio y equipos ágiles.',
              'Garanticé criterios de calidad, valor de negocio y satisfacción del usuario, de la entrega a la adopción.',
            ],
          },
        ],
        tags: ['Product Management', 'Backlog', 'Discovery', 'Stakeholder Management'],
      },
      {
        role: 'Gerente de Proyectos de Tecnología',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Ene/2016 – Dic/2018',
        groups: [
          {
            title: 'Principales logros y responsabilidades',
            items: [
              'Gestioné proyectos de tecnología de punta a punta, con cumplimiento de plazos, presupuesto y calidad.',
              'Atendí los segmentos industrial, alimentos, gas, seguridad y salud, con clientes como PifPaf, Promed y Gasox.',
              'Definí alcance, cronograma y gestión de riesgos, con planes de mitigación.',
              'Conduje la gestión de stakeholders y la relación con los clientes.',
            ],
          },
        ],
        tags: ['Project Management', 'B2B', 'Healthcare', 'CRM', 'Portales B2B2C', 'Industrial'],
      },
      {
        role: 'Analista de Sistemas',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Ene/2015 – Dic/2015',
        groups: [
          {
            title: 'Principales logros y responsabilidades',
            items: [
              'Hice el análisis de sistemas, optimicé flujos y diseñé módulos de software personalizados para cada cliente.',
              'Coordiné pruebas, homologación y entrega de las funcionalidades dentro del cronograma.',
            ],
          },
        ],
        tags: ['Análisis de Sistemas', 'Pruebas', 'Homologación'],
      },
      {
        role: 'Analista de Requisitos',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Abr/2014 – Dic/2014',
        groups: [
          {
            title: 'Principales logros y responsabilidades',
            items: [
              'Relevé las necesidades de los clientes y las transformé en requisitos y alcance para el equipo de desarrollo.',
            ],
          },
        ],
        tags: ['Requisitos', 'Alcance', 'B2B'],
      },
    ],
  },
  education: {
    title: 'Educación, cursos y certificaciones',
    academicTitle: 'Formación académica',
    academic: [
      {
        course: 'Posgrado en Inteligencia Artificial y Computacional',
        school: 'Universidad Federal de Viçosa (UFV)',
        period: 'Ago/2025 – Sep/2026',
        status: 'Completado',
      },
      {
        course: 'MBA en Inteligencia Artificial, Data Science y Big Data',
        school: 'Pontificia Universidad Católica de RS (PUC-RS)',
        period: 'Ago/2024 – Jul/2025',
        status: 'Completado',
      },
      {
        course: 'Licenciatura en Sistemas de Información',
        school: 'Universidad Federal de los Valles de Jequitinhonha y Mucuri (UFVJM)',
        period: 'Jul/2006 – Jul/2011',
        status: 'Completado',
      },
    ],
    certsTitle: 'Certificaciones',
    coursesTitle: 'Cursos especializados',
    courses: [
      'Gestión de Proyectos Competitivos – SUNY (EUA, NY)',
      'Liderazgo y Estrategia de Negocios – TERA',
      'Product Strategy – TERA',
      'IA en Negocios Digitales – TERA',
      'SQL para Product Managers – TRYBE',
      'Product Discovery – PM3',
      'Product Management – PM3',
      'JIRA con IA – YesAgile',
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Portugués', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio avanzado (lectura técnica fluida)' },
      { name: 'Español', level: 'Intermedio' },
    ],
  },
  cases: {
    title: 'AI Cases',
    intro: 'Aquí comparto proyectos, experimentos y aprendizajes con IA.',
    challenge: 'Desafío',
    solution: 'Solución',
    results: 'Resultados',
    visit: 'Visitar sitio',
    items: [
      {
        key: 'cotacao',
        title: 'Agente de cotización y compras para farmacias',
        alt: 'Comparativo de precios por proveedor armado por el agente de cotización',
        summary:
          'Agente de IA que lee la lista de reposición de la farmacia, entra en los sistemas de pedido de más de 20 proveedores, consulta el precio de cada medicamento, arma un comparativo lado a lado y hace el pedido. Funciona todas las noches, de la cotización a la compra.',
        challenge:
          'Comprar bien define el margen de la farmacia, pero cotizar y comprar es manual: cada proveedor tiene un portal o programa de pedidos diferente, con acceso, catálogo y condición de pago propios. Comparar artículo por artículo, proveedor por proveedor, es un trabajo lento y repetitivo.',
        solution: 'Agente de IA autónomo que se encarga de la compra de punta a punta:',
        solutionItems: [
          'Lee la lista de lo que hay que comprar directamente de la pantalla de reposición del sistema de compras',
          'Navega en los portales de pedidos y en programas instalados en la computadora, como lo haría un comprador',
          'Consulta el precio de cada medicamento en más de 20 proveedores, con la condición de pago de cada uno',
          'Arma un informe con una columna de precio por proveedor y lo guarda en una carpeta compartida',
          'Hace el pedido en el sistema del proveedor',
          'Funciona todas las noches',
        ],
        tags: ['Agentes de IA', 'Automatización de navegador', 'Computer use', 'Compras', 'Retail farmacéutico'],
      },
      {
        key: 'voos',
        title: 'Monitor de vuelos desde Ribeirão Preto',
        alt: 'Panel del monitor de vuelos desde Ribeirão Preto',
        summary:
          'Panel que sigue, 3 veces al día, los precios de los pasajes desde Ribeirão Preto (RAO) a 28 destinos en Brasil, con calendario de las fechas de viaje y avisos de baja de precio.',
        link: 'https://voos.filipenoman.com.br/',
        challenge:
          'Encontrar pasajes baratos desde un aeropuerto regional obliga a buscar en Google Flights destino por destino y fecha por fecha todos los días, sin historial para saber si el precio es bueno.',
        solution:
          'Recolector en Python que usa la búsqueda Explorar de Google Flights, guarda el historial de precios por destino y fecha y publica un panel con el menor precio de cada destino en ventanas de 7, 15 y 30 días, calendarios de las fechas en foco y avisos cuando el precio baja.',
        results: [
          'De cero a en línea en un día, construido con apoyo de IA',
          '28 destinos y los próximos 30 días revisados 3 veces al día',
          'Funciona gratis en GitHub Actions y GitHub Pages, sin servidor',
          'Panel en mi propio dominio: voos.filipenoman.com.br',
        ],
        tags: ['Python', 'GitHub Actions', 'GitHub Pages', 'Google Flights', 'Automatización', 'Datos'],
      },
      {
        key: 'danfe',
        title: 'XML de NF-e em PDF com URL pública',
        alt: 'Portada del caso XML de NF-e en PDF',
        summary:
          'Herramienta gratuita y API pública que convierte XML de NF-e en PDF del DANFE con URL pública — sin registro, sin clave de API y sin costo por documento.',
        link: 'https://danfe-magic-maker.lovable.app/',
        challenge:
          'Los endpoints de VTEX y de diversas plataformas, ERPs, etc. devuelven solo el XML de la NF-e, sin PDF del DANFE y sin URL pública para enviar al cliente final. Hoy el mercado resuelve esto con servicios pagos (MeuDanfe API, Focus NFe, NFe.io, WebmaniaBR) que cobran de R$ 0,03 a R$ 0,30 por documento y aún exigen autenticación, billing y gestión de claves. Para operaciones de alto volumen se vuelve un costo recurrente relevante; para devs y operaciones pequeñas es fricción innecesaria.',
        solution:
          'Servicio gratuito + API pública abierta (sin autenticación). El usuario pega el XML o sube el .xml y recibe al instante el PDF del DANFE alojado con URL pública estable, lista para compartir. O basta un POST con el XML en el body al endpoint público y la respuesta devuelve la URL del PDF — integrable en minutos, con parsing de NF-e y renderizado del DANFE 100% server-side.',
        results: [
          'MVP entregado y publicado en menos de 24h',
          'API pública abierta, sin clave y sin costo por documento',
          'URL pública del PDF lista para adjuntar en cualquier lugar',
          'Alternativa gratuita a servicios que cobran por la generación',
        ],
        tags: ['SaaS', 'API Pública', 'NF-e', 'DANFE', 'VTEX', 'E-commerce', 'Lovable Cloud', 'Edge Functions', 'Open Tool'],
      },
      {
        key: 'retiro',
        title: 'Retiro Mariah 2026',
        alt: 'Portada del caso Retiro Mariah 2026',
        summary:
          'Implementación de one page de evento + administrador. Landing page completa para evento religioso con venta de entradas online.',
        link: 'https://retiromariah.com.br/',
        challenge:
          'Crear una presencia digital profesional para un retiro espiritual, que transmitiera credibilidad y facilitara la venta de entradas online, la administración de pagos, el control y el envío de e-mails personalizados.',
        solution:
          'Desarrollo de landing page responsiva con integración con pasarela de pago (Mercado Pago) y diseño alineado con la identidad del evento. Construido con React, TypeScript y Tailwind CSS.',
        results: [
          'Sitio publicado y funcional en menos de 48 horas',
          'Diseño responsivo optimizado para móvil y desktop',
          'Integración con sistema de pago para venta de entradas',
          'Admin completo con gestión de entradas, pagos y envío de e-mails',
        ],
        tags: ['One Page', 'Administrador Interno', 'UI/UX', 'Mercado Pago', 'Gestión de Entradas', 'Gestión de Pagos', 'Gestión de E-mails Personalizados'],
      },
    ],
  },
  skills: {
    title: 'Habilidades y competencias',
    groups: [
      {
        name: 'Inteligencia artificial y agentes',
        items: [
          'IA generativa (GenAI)',
          'LLMs (Large Language Models)',
          'Agentes de IA (AI Agents)',
          'IA agéntica (Agentic AI)',
          'Multiagentes',
          'Orquestación de agentes (Agent Orchestration)',
          'Workflows agénticos (Agentic Workflows)',
          'Automatización de procesos (Workflow Automation)',
          'Plataformas no-code y low-code',
          'IA conversacional (Conversational AI)',
          'Análisis de conversaciones con IA (Conversation Analytics)',
          'Análisis de sentimiento',
          'Clusterización y clasificación de texto',
          'Resúmenes con IA',
          'Memoria de agentes',
          'RAG (Retrieval-Augmented Generation)',
          'Embeddings',
          'Bases de datos vectoriales (Vector Databases)',
          'Búsqueda semántica',
          'Búsqueda híbrida (Hybrid Search)',
          'Reranking',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol) Client y Server',
          'Ingeniería de prompts (Prompt Engineering)',
          'Ingeniería de contexto (Context Engineering)',
          'Evaluación de agentes y modelos (evals)',
          'Pruebas A/B de prompts y modelos',
          'Guardrails',
          'Human-in-the-loop (revisión humana)',
          'Fine-tuning',
          'Observabilidad de LLMs',
          'Multi-LLM y enrutamiento de modelos',
          'Optimización del costo de inferencia',
          'Gobernanza de IA',
          'Machine Learning',
          'PLN (NLP)',
          'Recomendación y personalización',
          'Prototipado rápido con IA',
        ],
      },
      {
        name: 'Gestión de producto',
        items: [
          'Product Management',
          'Estrategia de producto (Product Strategy)',
          'Product Discovery',
          'Product Delivery',
          'Roadmap de producto',
          'Gestión de portafolio',
          'OKRs y KPIs',
          'Go-to-Market (GTM)',
          'Backlog y user stories',
          'Priorización (RICE, ICE, MoSCoW, WSJF, Kano)',
          'Opportunity Solution Tree',
          'Jobs to Be Done (JTBD)',
          'User Research',
          'Design Thinking',
          'Lean Startup',
          'Lean Inception',
          'Value Proposition Canvas',
          'Business Model Canvas',
          'Feature flags y rollout gradual',
        ],
      },
      {
        name: 'Datos y growth',
        items: [
          'SQL',
          'BigQuery',
          'Product Analytics',
          'Pruebas A/B y experimentación',
          'Análisis de embudo y cohortes',
          'Event tracking',
          'LTV y CAC',
          'Modelado de atribución',
          'Server-side tracking',
          'CDP (Customer Data Platform)',
          'CRM y Martech',
          'NPS y CSAT',
        ],
      },
      {
        name: 'Dominios de negocio',
        items: [
          'SaaS B2B',
          'WhatsApp Business Platform',
          'Meta Business Agent',
          'RCS y Telegram',
          'Fintech',
          'Pagos y gateway (PCI-DSS)',
          'Pagos conversacionales',
          'Crédito',
          'Antifraude y contracargos',
          'BaaS (Banking as a Service)',
          'Cashback y fidelización',
          'E-commerce y retail omnicanal',
          'Salud',
          'SuperApp',
          'B2B, B2C y B2B2C',
        ],
      },
      {
        name: 'Tecnología',
        items: [
          'APIs REST',
          'Webhooks',
          'Integración de sistemas',
          'Arquitectura de eventos',
          'Microservicios',
          'DevOps y CI/CD',
          'Seguridad de la información (ISO/IEC 27001)',
          'Protección de datos (LGPD)',
        ],
      },
      {
        name: 'Liderazgo y gestión',
        items: [
          'Liderazgo de equipos multidisciplinarios',
          'Gestión de personas',
          'Contratación y desarrollo de talento',
          'Gestión de stakeholders y C-Level',
          'Gestión de proyectos y PMO',
          'Gestión de riesgos y dependencias',
          'Gestión de CAPEX y OPEX',
          'Métodos ágiles (Scrum, Kanban, SAFe)',
          'Flight Levels',
        ],
      },
    ],
    toolsTitle: 'Herramientas y tecnologías',
  },
  testimonials: {
    title: 'Lo que dicen sobre mí',
    intro: 'Recomendaciones de profesionales con quienes tuve el placer de trabajar.',
    items: [
      {
        key: 'nayara',
        quote:
          'Filipe ejerce su liderazgo de forma ética, espontánea y cautivadora, dedicando atención y cuidado a sus colaboradores. En su experiencia, es capaz de trazar estrategias a largo plazo, así como hacer entregas rápidas de resultados. Tuve la alegría de haber integrado más de uno de los equipos que él lideró, lo que me posibilitó aprender mucho.',
        name: 'Nayara Ribeiro',
        role: 'Product Manager | Product Owner',
      },
      {
        key: 'marilia',
        quote:
          'Tuve la oportunidad de trabajar con Luiz Filipe durante un período muy importante de mi trayectoria profesional. Como líder, Filipe tiene una capacidad única de desarrollar personas. Él conduce al equipo con claridad, paciencia y propósito, siempre incentivando el estudio y la búsqueda de conocimiento.',
        name: 'Marilia Soares',
        role: 'Product Owner | Pagamentos & Automação',
      },
      {
        key: 'vinicius',
        quote:
          'Tuve la oportunidad de trabajar y conocer sus habilidades excepcionales. Quedé impresionado con su creatividad, responsabilidad y habilidades de liderazgo, haciéndolo uno de los mejores líderes con quien he tenido contacto. Es capaz de pensar fuera de la caja y encontrar soluciones innovadoras.',
        name: 'Vinicius Alencar',
        role: 'Tech Manager | Software Developer',
      },
      {
        key: 'fernanda',
        quote:
          'Tuve el privilegio de ser liderada por Filipe y puedo afirmar que es un líder ejemplar. Además de un conocimiento técnico indiscutible en Producto, posee un enorme carisma y responsabilidad en la conducción del equipo. Con él, aprendí lecciones valiosas sobre estrategia y liderazgo que llevaré para toda la vida. Bajo su gestión, estructuró nuestra área desde cero, transformando procesos en un flujo ágil y de alta calidad. Es el tipo de gestor que inspira con el ejemplo, desarrolla talentos y entrega resultados fuera de la curva.',
        name: 'Fernanda Queiroz',
        role: 'UX/UI Lead | AI Design Lead',
      },
    ],
  },
  blog: {
    title: 'Blog',
    intro: 'Novedades, aprendizajes y bastidores de producto e IA. Los posts están escritos en portugués.',
    empty: 'El primer post sale pronto. Mientras tanto, sígueme en LinkedIn.',
    all: 'Ver todos los posts',
    follow: 'Seguir en LinkedIn',
  },
  contact: {
    title: '¿Conversamos?',
    text: 'Me gusta intercambiar ideas sobre producto, agentes de IA y proyectos digitales. Escríbeme por donde prefieras.',
    email: 'Email',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
  },
  footer: { rights: 'Todos los derechos reservados.', rss: 'RSS del blog' },
};

export default es;
