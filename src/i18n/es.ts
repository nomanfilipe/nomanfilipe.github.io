import type { Content } from './types';

const es: Content = {
  lang: 'es',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead y Head de Producto',
    description:
      'Más de 10 años liderando producto en SaaS, fintech, salud y e-commerce. Agentes de IA, IA generativa, LLMs, RAG y pagos. Mira el CV completo.',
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
        paragraphs: ['Lidero el dominio Cross, con cuatro pods: Inteligencia Artificial (WOZ), integraciones y automatizaciones, Meta y canales. Respondo por visión, estrategia de producto, roadmap y go-to-market (GTM) en un SaaS B2B de atención conversacional, BSP oficial de Meta.'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Entregué la Conversation Orchestration API (orquestación de conversaciones) y WhatsApp Payments (pago dentro de la conversación), que generaron **US$ 100 mil** en incentivos de Meta.',
              'Lideré el desarrollo de la plataforma de IA: asistente conversacional que crea, optimiza y prueba multiagentes, con multi-LLM, enrutamiento de modelos por complejidad, follow-up y gobernanza de IA con métricas de calidad, observabilidad y LGPD.',
              'Desarrollé el análisis de conversaciones con IA (conversation analytics): agrupa por tema (clusterización), clasifica e identifica el sentimiento del cliente. El resumen, con motivo del contacto y próximos pasos, se convierte en memoria del agente en la siguiente interacción.',
              'Lideré la implementación de RCS y Telegram en la plataforma omnicanal, con envíos masivos y atención conversacional.',
              'Evoluciono el motor de IA con reranking y búsqueda híbrida, fine-tuning, pruebas A/B de prompts y modelos y human-in-the-loop.',
            ],
          },
        ],
      },
      {
        role: 'AI Product Lead',
        company: 'Octadesk (grupo LWSA)',
        location: 'São Paulo – SP (híbrido)',
        period: 'Ene/2026 – Ago/2026',
        paragraphs: ['Lideré el squad de Inteligencia Artificial, Integraciones y Automatizaciones, responsable de WOZ, motor de agentes de IA generativa, y desarrollé cuatro agentes de IA en producción.'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'WOZ 4: diseñé la nueva generación del motor, reemplazando un pipeline de micro-prompts encadenados (clasificación de intención, recolección, búsqueda y respuesta) por prompt único, tool calling nativo (function calling), RAG con embeddings y base de datos vectorial, ingeniería de contexto, guardrails y memoria de sesión. **+30 p.p.** en la tasa de resolución y reducción del **35%** en el costo mensual del producto.',
              'Agente SDR para el sector educativo: del lead de la campaña en Meta a la inscripción en el examen de admisión, con precalificación, follow-up y retorno de la conversión por la Conversions API. **+19%** de inscripciones y promedio de **1.000 atenciones por día**.',
              'Agente de posventa para retail, integrado a VTEX: segunda vía del boleto, factura, estado del pago, seguimiento y apertura de tickets a partir del pedido. NPS **+85** y **+50%** de resolución E2E (de punta a punta).',
              'Agente de compras para retail: concierge que recomienda productos según el pedido del cliente y arma el carrito con sus elecciones y cantidades.',
              'Agente SDR de precalificación de leads, integrado a HubSpot: registra la oportunidad en el CRM, busca horarios, agenda la reunión y entrega un resumen estructurado al consultor.',
              'Tareas automatizadas: evolucioné la funcionalidad para que el agente identifique intenciones, recopile datos en la conversación y se integre con cualquier sistema externo vía API.',
              'CDP: entregué la Customer Data Platform interna, con motor de score.',
            ],
          },
        ],
      },
      {
        role: 'Head de Producto',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        paragraphs: ['Respondí por la estrategia de producto de los canales digitales y omnicanal (e-commerce, app, tiendas físicas, PDV y televentas) del mayor e-commerce de máquinas y herramientas de Brasil. Lideré a **14 personas** (PMs, POs y UX/UI Designers), con roadmap guiado por OKRs y gestión de CAPEX y OPEX.'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'CRM en WhatsApp: lideré la recuperación de carritos abandonados, con **5 p.p.** de conversión y **+400%** de ingresos.',
              'Crédito B2B: lideré el desarrollo del motor de crédito propio, que aumentó las ventas B2B en **30%**.',
              'Pagos: lideré la refactorización del flujo de pagos del e-commerce, con **+5 p.p.** en tarjeta de crédito y **R$ 1,2 millones** menos en contracargos.',
              'Catálogo con IA: lideré la creación de la ficha técnica que clasifica productos, extrae y estandariza datos, con **R$ 900 mil por año** de ahorro y **28%** menos tiempo de registro.',
              'IA conversacional: lideré el lanzamiento del asistente con PLN (NLP) e IA generativa en la página de producto, con **+5 p.p.** de conversión al carrito.',
              'Reseñas con IA: lideré reseñas con fotos, videos y resúmenes generados por IA, con **+316%** de reseñas por mes.',
              'Martech: lideré la unificación de los datos cross-channel, con reducción del **10%** en los costos de marketing.',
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
              'Antifraude: lideré la prevención de fraudes, con reducción del **52%** en contracargos aprobados por la mesa manual y de **0,1 p.p.** en la tasa anual de contracargos.',
              'Conciliación: lideré los equipos que elevaron la conciliación de cuentas por cobrar de **50% a 84%**.',
              'Consolidé el área de productos financieros, uniendo pagos, procesos y equipos, y conduje el roadmap del ERP B2B de la compañía (BSeller).',
            ],
          },
        ],
      },
      {
        role: 'CPO (Director de Productos)',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        paragraphs: ['Dirigí el portafolio digital de Mais TODOS, muy ligado a Cartão de TODOS y en intersección con las demás unidades de negocio del grupo. Llegué a CPO (Chief Product Officer) en menos de dos años y armé el área de producto desde cero, con **25 personas** (PMs, POs, QA, UX, UI, UX Writing y UX Research).'],
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'SuperApp: lideré la creación de la wallet B2C Cartão de TODOS, de cero a **5 millones de usuarios**, integrada al ERP de salud, con más de **500 mil** consultas agendadas por mes, resultados de exámenes, recuperación de más de **R$ 200 mil** al mes en mensualidades dentro de la app y una base de **20 millones** de beneficiarios.',
              'Pagos: lideré la creación del gateway de pagos desde cero, con certificación PCI-DSS, y del motor de recurrencia de suscripciones, que transacciona **10 dígitos por año**.',
              'Cashback y fidelización: lideré la plataforma de comercios, con cashback closed loop (más de **R$ 2 millones** de cashback generado al mes), private label y POS, conectada por APIs a socios como Raia Drogasil, Ultragaz y TIM.',
              'Crédito y banca: lideré el motor de crédito conectado a varios socios, para financiamiento odontológico, médico, de clínicas y de franquicias (cerca de **R$ 10 millones por año**), y **2 bancos digitales**, para personas y empresas, construidos desde cero vía BaaS (Banking as a Service).',
              'Portales B2B y B2B2C: lideré los portales de compra de productos y servicios para comercios y unidades de negocio, y conduje el portafolio con el C-Level de tecnología, marketing, operaciones y ventas.',
            ],
          },
        ],
      },
      {
        role: 'Head de Producto',
        company: 'Mais TODOS (Grupo Cartão de TODOS)',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Logros y resultados',
            items: [
              'Hice el 0 a 1 de la startup, de la ideación al mercado: base del crecimiento de **cero a 7 dígitos** de facturación en 2 años.',
              'Contraté y lideré el equipo de producto, estructuré discovery y delivery e implanté métricas de CSAT y NPS.',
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
              'Definí la visión de producto y conduje product discovery y lean inception, alineando negocio y equipos ágiles.',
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
              'Conduje proyectos de software de punta a punta (alcance, cronograma, presupuesto, riesgos y calidad) para industria, alimentos, gas, seguridad y salud, con clientes como PifPaf, Promed y Gasox.',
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
              'Diseñé módulos a medida para cada cliente y coordiné pruebas, homologación y entrega.',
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
        title: 'Agente de IA que cotiza medicamentos con más de 20 proveedores y hace la compra',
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
        key: 'boacha',
        title: 'Sitio web inmersivo con productos en 3D y captación de revendedores',
        alt: 'Portada del sitio de Produtos Boachá, con una paleta de acerola y la frase Onde a fruta é fruta',
        summary:
          'Sitio de Produtos Boachá, fábrica de paletas, helados, açaí y pulpas de fruta de Ipaba (Brasil), creado con apoyo de IA, del diseño visual al código. En línea en produtosboacha.com.br.',
        challenge:
          'Presentar decenas de sabores en varias líneas de producto, recibir pedidos de reventa y de fiestas y lograr que la marca se encuentre en buscadores y en asistentes de IA.',
        solution:
          'Sitio estático con paletas en 3D, carruseles por línea de producto, catálogo en PDF, una página para cada línea y tres formularios: contacto, reventa con congelador y fiestas. Los datos estructurados, el sitemap y llms.txt hacen que buscadores y asistentes de IA puedan leer el contenido.',
        results: [
          'En producción en produtosboacha.com.br',
          '10 páginas, con 46 sabores de paleta y 5 mini paletas organizados por línea',
          '19 preguntas frecuentes publicadas también como datos estructurados',
          'Alojado en GitHub Pages, sin servidor',
        ],
        tags: ['IA generativa', 'Sitio institucional', 'SEO', 'GEO', 'Datos estructurados', 'GitHub Pages'],
      },
      {
        key: 'voos',
        title: 'Agente de viajes que caza pasajes baratos y lleva directo a la compra',
        alt: 'Panel del monitor de vuelos desde Ribeirão Preto',
        summary:
          'Panel que sigue, 3 veces al día, los precios de los pasajes desde Ribeirão Preto (RAO) a 28 destinos en Brasil, con calendario de las fechas de viaje y avisos de baja de precio.',
        challenge:
          'Encontrar pasajes baratos desde un aeropuerto regional obliga a buscar en Google Flights destino por destino y fecha por fecha todos los días, sin historial para saber si el precio es bueno.',
        solution:
          'Recolector en Python que usa la búsqueda Explorar de Google Flights, guarda el historial de precios por destino y fecha y publica un panel con el menor precio de cada destino en ventanas de 7, 15 y 30 días, calendarios de las fechas en foco y avisos cuando el precio baja.',
        results: [
          'De cero a en línea en un día, construido con apoyo de IA',
          '28 destinos y los próximos 30 días revisados 3 veces al día',
          'Funciona gratis en GitHub Actions y GitHub Pages, sin servidor',
          'Panel en dominio propio',
        ],
        tags: ['Python', 'GitHub Actions', 'GitHub Pages', 'Google Flights', 'Automatización', 'Datos'],
      },
      {
        key: 'danfe',
        title: 'API gratuita que convierte XML de NF-e en PDF con enlace público al instante',
        alt: 'Portada del caso XML de NF-e en PDF',
        summary:
          'Herramienta gratuita y API pública que convierte XML de NF-e en PDF del DANFE con URL pública — sin registro, sin clave de API y sin costo por documento.',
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
          'Optimización de costo de inferencia',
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
          'Arquitectura orientada a eventos',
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
