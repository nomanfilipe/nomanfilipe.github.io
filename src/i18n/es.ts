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
        paragraphs: ['SaaS B2B de atención conversacional y BSP oficial de Meta. Desde septiembre, con un alcance mayor, lidero todo el dominio Cross: además de Inteligencia Artificial (WOZ), integraciones y automatizaciones, los pods Meta y Canales.'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Respondo por visión, estrategia de producto, roadmap y go-to-market (GTM), con pods multidisciplinarios de producto, diseño e ingeniería e interlocución directa con el C-Level.',
              'Entregué la Conversation Orchestration API (orquestación de conversaciones) y WhatsApp Payments (pago dentro de la conversación), que generaron **US$ 100 mil** en incentivos de Meta. También lidero el proyecto de Meta Business Agent.',
              'Lideré la creación de la plataforma de IA con asistente conversacional que crea, optimiza y prueba multiagentes, con integraciones HTTPS, MCP Client y Server, follow-up, BYOK, multi-LLM y enrutamiento de LLMs por complejidad.',
              'Desarrollé el análisis de conversaciones con IA (conversation analytics): mina, agrupa por tema y categoriza todas las conversaciones y destaca las que necesitan atención. El resumen final, con motivo del contacto, sentimiento y próximos pasos, se convierte en memoria del agente en la siguiente interacción.',
              'Lancé RCS y Telegram en la plataforma omnicanal, con envíos masivos y atención conversacional.',
              'Evoluciono el motor de IA con reranking y búsqueda híbrida, fine-tuning, pruebas A/B de prompts y modelos y human-in-the-loop, con gobernanza de IA, observabilidad de LLMs y LGPD.',
            ],
          },
        ],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Ene/2026 – Ago/2026',
        paragraphs: ['Lideré el squad de Inteligencia Artificial, Integraciones y Automatizaciones, responsable de WOZ, motor de agentes de IA generativa.'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Diseñé y lideré WOZ 4, la nueva generación del motor: **+30 p.p.** en la tasa de resolución de conversaciones y **−35%** en el costo mensual del producto. Reemplacé una cadena de micro-prompts por un prompt único con tool calling nativo (function calling), RAG con embeddings y base de datos vectorial, guardrails y memoria de sesión.',
              'Evolucioné las tareas automatizadas: el agente recopila datos en la conversación y consulta sistemas externos por API.',
              'Lideré la construcción del CDP (Customer Data Platform) interno, con motor de score y segmentación de clientes.',
            ],
          },
        ],
      },
      {
        role: 'Head de Producto (Group Product Manager)',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        paragraphs: ['Mayor e-commerce de máquinas y herramientas de Brasil, con operación omnicanal (sitio, app, tiendas físicas, PDV y televentas). Definí la estrategia de los canales digitales y lideré a **14 personas** (PMs, POs y UX/UI Designers), con roadmap guiado por OKRs, product discovery y gestión de CAPEX y OPEX.'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Lancé un asistente de IA conversacional con PLN (NLP) e IA generativa: **+5 p.p.** de conversión de la página de producto al carrito.',
              'Refactoricé el flujo de pagos del e-commerce: **+5 p.p.** en tarjeta de crédito y **R$ 1,2 millones** menos en contracargos (de 2024 a 2025).',
              'Creé una ficha técnica con IA que clasifica productos, extrae y estandariza los datos del catálogo: **R$ 900 mil por año** de ahorro en una solución de terceros y **28%** menos tiempo de registro.',
              'Desarrollé un motor de crédito propio, que aumentó en **30%** las ventas B2B.',
              'Implementé la recuperación de carritos abandonados por WhatsApp (CRM): **5 p.p.** de conversión y **+400%** de ingresos.',
              'Lancé evaluaciones de productos con fotos, videos y resúmenes generados por IA: **+316%** de evaluaciones por mes.',
              'Unifiqué los datos cross-channel en el proyecto de Martech: **−10%** en los costos de marketing.',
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
            title: 'Logros y resultados',
            items: [
              'Implementé la estrategia de prevención de fraudes (antifraude): **−52%** en los contracargos aprobados por la mesa manual y **−0,1 p.p.** al año en contracargos.',
              'Elevé la conciliación de cuentas por cobrar de **50% a 84%**, con equipos multidisciplinarios.',
              'Consolidé el área de productos financieros y gestioné el backlog y el roadmap del ERP B2B de la compañía (BSeller, JV con PetLove).',
            ],
          },
        ],
      },
      {
        role: 'CPO (Director de Productos)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        paragraphs: ['Startup de tecnología del Grupo Cartão de TODOS. Llegué a CPO (Chief Product Officer) en menos de dos años en el grupo. Respondí por toda la línea de productos digitales y por un área de **25 personas** (PMs, POs, QA, UX, UI, UX Writing y UX Research).'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Creé el SuperApp Cartão de TODOS (wallet B2C), de cero a más de **5 millones de usuarios** y **20 millones** de beneficiarios, integrado al ERP de salud de las clínicas, con **más de 500 mil** citas agendadas por mes y resultados de exámenes en la app.',
              'Desarrollé un gateway de pagos con certificación PCI-DSS y un motor de recurrencia inteligente, que transacciona **10 dígitos por año**.',
              'Creé la plataforma de comercios, con cashback closed loop, private label y POS, conectada por APIs a socios como Raia Drogasil, Ultragaz, TIM y AWIN.',
              'Desarrollé un motor de crédito B2C para procedimientos médicos y odontológicos (**~R$ 10 millones por año**), con múltiples socios.',
              'Desarrollé bancos digitales para personas y empresas vía BaaS (Banking as a Service) y portales B2B y B2B2C para comercios y unidades de negocio.',
            ],
          },
        ],
      },
      {
        role: 'Head de Producto (Group Product Manager)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Hice el 0 a 1 de la startup, de la ideación al mercado: base del crecimiento de **cero a 7 dígitos** de facturación en 2 años.',
              'Contraté y lideré el equipo de producto y estructuré el flujo de discovery y delivery.',
              'Definí estrategias de personalización y fidelización e implanté métricas de satisfacción (F4P, CSAT y NPS).',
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
            title: 'Logros y resultados',
            items: [
              'Definí la visión de producto, gestioné y prioricé el backlog y conduje product discovery y lean inception con stakeholders de negocio y equipos ágiles.',
            ],
          },
        ],
      },
      {
        role: 'Gerente de Proyectos de Tecnología',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Ene/2016 – Dic/2018',
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Gestioné proyectos de software de punta a punta (alcance, cronograma, presupuesto, riesgos y calidad) en los segmentos industrial, alimentos, gas, seguridad y salud, con clientes como PifPaf, Promed y Gasox.',
              'Conduje la gestión de stakeholders y la relación con los clientes.',
            ],
          },
        ],
      },
      {
        role: 'Analista de Sistemas',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Ene/2015 – Dic/2015',
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Hice el análisis de sistemas, diseñé módulos personalizados para cada cliente y coordiné pruebas, homologación y entrega.',
            ],
          },
        ],
      },
      {
        role: 'Analista de Requisitos',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Abr/2014 – Dic/2014',
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Relevé las necesidades de los clientes y las transformé en requisitos y alcance para el equipo de desarrollo.',
            ],
          },
        ],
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
        name: 'IA y agentes',
        items: [
          'IA generativa (GenAI)',
          'LLMs',
          'Agentes de IA (AI Agents)',
          'IA agéntica (Agentic AI)',
          'Multiagentes y orquestación',
          'IA conversacional',
          'RAG',
          'Embeddings',
          'Bases de datos vectoriales',
          'Búsqueda híbrida y reranking',
          'Tool calling (function calling)',
          'MCP (Model Context Protocol)',
          'Ingeniería de prompts',
          'Ingeniería de contexto',
          'Evals',
          'Pruebas A/B de prompts y modelos',
          'Guardrails',
          'Human-in-the-loop',
          'Fine-tuning',
          'Observabilidad de LLMs',
          'Multi-LLM',
          'Análisis de sentimiento',
          'Gobernanza de IA',
          'Machine Learning',
          'PLN (NLP)',
          'Automatización no-code y low-code',
        ],
      },
      {
        name: 'Producto',
        items: [
          'Product Management',
          'Estrategia de producto',
          'Product Discovery',
          'Product Delivery',
          'Roadmap',
          'Gestión de portafolio',
          'OKRs y KPIs',
          'Go-to-Market (GTM)',
          'Backlog',
          'Priorización (RICE, WSJF, Kano)',
          'Jobs to Be Done',
          'Opportunity Solution Tree',
          'User Research',
          'Pruebas A/B y experimentación',
        ],
      },
      {
        name: 'Datos y tecnología',
        items: [
          'SQL',
          'BigQuery',
          'Product Analytics',
          'Embudo y cohortes',
          'LTV y CAC',
          'CDP',
          'CRM y Martech',
          'NPS y CSAT',
          'APIs REST',
          'Webhooks',
          'Microservicios',
          'CI/CD',
          'LGPD',
        ],
      },
      {
        name: 'Negocio',
        items: [
          'SaaS B2B',
          'WhatsApp Business Platform',
          'RCS',
          'Fintech',
          'Pagos y gateway (PCI-DSS)',
          'Crédito',
          'Antifraude',
          'BaaS',
          'Cashback y fidelización',
          'E-commerce y retail omnicanal',
          'Salud',
          'SuperApp',
          'B2B, B2C y B2B2C',
        ],
      },
      {
        name: 'Liderazgo',
        items: [
          'Gestión de personas',
          'Contratación y desarrollo de talentos',
          'Gestión de stakeholders y C-Level',
          'Gestión de proyectos y PMO',
          'CAPEX y OPEX',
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
