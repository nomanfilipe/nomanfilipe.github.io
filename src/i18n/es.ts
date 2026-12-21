import type { Content } from './types';

const es: Content = {
  lang: 'es',
  meta: {
    title: 'Luiz Filipe Noman | AI Product Lead y Group Product Manager | Agentes de IA, SaaS y Datos',
    description:
      'AI Product Lead con 14+ años en SaaS conversacional, fintech y e-commerce. Lidera agentes de IA, la alianza con Meta y los nuevos canales en Octadesk (LWSA). Trayectoria, resultados y CV.',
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
    role: 'AI Product Lead | Group Product Manager',
    headline: 'Conecto visión, cliente y ejecución para entregar resultados',
    intro:
      'Trabajo en la intersección entre IA agéntica y SaaS conversacional de alto volumen. Hoy lidero el dominio Cross en Octadesk (LWSA): WOZ, el motor de agentes de IA, las integraciones y automatizaciones, y los datos.',
    cv: 'Descargar CV',
    cases: 'Ver AI Cases',
    blog: 'Leer el blog',
    stats: [
      { value: '14+', label: 'años de experiencia' },
      { value: '5M+', label: 'usuarios impactados' },
      { value: '40+', label: 'proyectos liderados' },
    ],
    ledgerTitle: 'Algunos resultados',
    ledger: [
      { value: '+30 p.p.', label: 'en la tasa de resolución de conversaciones con WOZ 4', where: 'Octadesk' },
      { value: '−30%', label: 'en el costo mensual del producto WOZ', where: 'Octadesk' },
      { value: '5M+', label: 'usuarios en el SuperApp Cartão de TODOS, creado desde cero', where: 'Mais TODOS' },
      { value: 'R$ 900k', label: 'ahorrados por año con una ficha técnica propia hecha con IA', where: 'Loja do Mecânico' },
      { value: '+316%', label: 'en evaluaciones de productos por mes', where: 'Loja do Mecânico' },
    ],
  },
  experience: {
    title: 'Experiencia profesional',
    items: [
      {
        role: 'Product Lead',
        company: 'Octadesk',
        location: 'São Paulo – SP (híbrido)',
        period: 'Ene/2026 – Actual',
        paragraphs: [
          'Trabajo en la intersección entre IA agéntica y SaaS conversacional de alto volumen, buscando soluciones que equilibren experiencia del cliente, costo operativo e ingresos.',
          'En Octadesk (LWSA), BSP oficial de Meta, lidero el dominio Cross: el frente de agentes de IA (WOZ, motor de agentes de IA generativa), el frente Meta y los proyectos de los programas de incentivos de Meta, los nuevos canales (RCS y Telegram), las integraciones y automatizaciones y los datos (CDP interno).',
        ],
        groups: [
          {
            title: 'Principales entregas y resultados',
            items: [
              'Concepción y liderazgo de WOZ 4, la nueva generación del motor de agentes de IA: reemplacé un pipeline de micro-prompts encadenados (clasificador de intención → recolección → búsqueda → respuesta) por una arquitectura de prompt único con tool-calling nativo (búsqueda semántica en base de conocimiento, recolección de datos, ejecución de tareas automatizadas, transferencia y cierre) y memoria de sesión stateful. Resultado: +30 p.p. en la resolución de conversaciones y reducción del 30% en el costo mensual del producto.',
              'Asistente de IA: un chat interno que actúa como arquitecto de soluciones conversacional, creando y optimizando agentes de IA con integraciones HTTP.',
              'BYOK, multi-LLM y enrutamiento de LLMs por complejidad.',
              'WhatsApp Payments e integración de pagos en otros canales, como Telegram, RCS e Instagram.',
              'API de orquestación de conversaciones + Meta Business Agent.',
              'CDP (Customer Data Platform) interno a nivel de compañía, con motor de score y segmentación.',
              'Integración de nuevos canales: RCS y Telegram (envíos masivos y conversacional).',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Liderazgo del dominio Cross en la vertical de Inteligencia Artificial: integraciones y automatizaciones, nuevos canales y Meta.',
              'Liderazgo de equipo multidisciplinario, GTM e interfaz directa con Ingeniería de Plataforma, Customer Success, Ventas, Marketing, Soporte y C-Level.',
              'Gobernanza y performance de IA, con definición de métricas de calidad de respuesta, observabilidad del pipeline y política de datos (LGPD).',
            ],
          },
        ],
        tags: ['AI/ML', 'Agentes de IA', 'LLM', 'Tool calling', 'SaaS', 'Copilot', 'Automatización', 'CDP', 'WhatsApp'],
      },
      {
        role: 'Group Product Manager',
        company: 'Loja do Mecânico',
        location: 'Barueri – SP',
        period: 'Mar/2024 – Oct/2025',
        groups: [
          {
            title: 'Principales entregas y resultados',
            items: [
              'Desarrollo de IA conversacional con PLN e IA Generativa que generó aumento de conversión en 5 p.p. (PDP → Add to Cart).',
              'Lideré la refactorización del flujo de pagos del e-commerce, que resultó en +5 p.p. en tarjeta de crédito y R$ 1,2 millones menos en contracargos (2024 → 2025).',
              'Implementación de estrategia de carritos abandonados vía WhatsApp, con conversión de 5 p.p. y aumento de ingresos de +400%.',
              'Martech: lideré el proyecto de unificación de datos cross-channel de la compañía, reduciendo los costos de marketing en un 10%.',
              'Desarrollo de motor de crédito propio que aumentó las ventas B2B de la compañía en 30%.',
              'Desarrollo de ficha técnica propia con IA para clasificación de productos, extracción y estandarización de datos que redujo el costo en 900k/año con solución de terceros y redujo en 28% el tiempo del proceso de registro de productos.',
              'Implementación de review de productos con fotos, videos y resúmenes generados con IA que generó aumento de 316% de evaluaciones/mes.',
              'Estructuración de estándar de procesos y gobernanza para proyectos y productos, con definición de inversiones y costos (CAPEX y OPEX), rituales, métricas, objetivos y comunicación.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Responsable de liderar la estrategia de los canales digitales (sitio, app, tiendas físicas, PDV y televentas) de Loja do Mecânico, actualmente el mayor e-commerce de máquinas y herramientas de Brasil, alineando iniciativas a las metas de negocio: desde el desarrollo del producto y concepción hasta el lanzamiento y optimización post-implementación.',
              'Líder de equipo de 14 personas, responsable de gestionar Product Managers, Product Owners, UX/UI, garantizando alineamiento estratégico y ejecución eficaz de los roadmaps de productos.',
              'Priorización y coordinación del desarrollo de soluciones que optimicen la experiencia del cliente, garantizando aumento de conversión e impulsando las ventas de los productos.',
              'Gestión de todas las fases del desarrollo y punto focal con áreas stakeholders de tecnología, marketing, operaciones y ventas.',
              'Análisis de datos de mercado, comportamiento del consumidor y métricas de performance para identificar oportunidades de innovación y mejora continua.',
              'Deep dive en el ecosistema minorista para traducir las necesidades de los clientes relacionadas con la construcción, configuración y personalización de procesos y construir el roadmap de producto, garantizando el alineamiento total entre los objetivos de negocio y las entregas. Responsable de desglosar las metas estratégicas (OKRs) en iniciativas accionables y KPIs.',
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
            title: 'Principales entregas y resultados',
            items: [
              'Implementación de estrategias de prevención y mitigación de fraudes, con destaque para la reducción de 52% del chargeback aprobado por la mesa (manual).',
              'Coordinación multidisciplinaria para reducir pérdidas y aumentar la conciliación de recibibles, que aumentó de 50% a 84%.',
              'Reducción anual de chargeback en 0,1 p.p./año.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Lideré la consolidación e integración del área de productos financieros, promoviendo sinergia entre equipos y procesos para optimizar resultados.',
              'Desarrollo e implementación de estrategias eficaces para prevención y mitigación de fraudes, garantizando la seguridad e integridad de las operaciones financieras.',
              'Puente entre áreas técnicas y de negocio, facilitando la comunicación y el alineamiento estratégico para maximizar el impacto de las soluciones implementadas.',
              'Gestión del backlog y del roadmap del ERP de la compañía B2B (BSeller, JV con PetLove) basado en los riesgos, objetivos del negocio y necesidades de las áreas y usuarios.',
            ],
          },
        ],
        tags: ['Product Management', 'Payments', 'Fraud Prevention', 'ERP'],
      },
      {
        role: 'Director de Productos',
        company: 'Mais TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Nov/2020 – May/2023',
        groups: [
          {
            title: 'Principales entregas y resultados',
            items: [
              'Lideré el desarrollo del nuevo ecosistema tecnológico del grupo Cartão de Todos, integrado al ERP de la compañía y a las unidades de negocio. Destaque: liderazgo de la aplicación (Wallet SuperApp B2C – Cartão de TODOS) desarrollada desde cero, que alcanzó más de 5 millones de usuarios y 20 millones de beneficiarios. La solución fue integrada al ERP de salud de las clínicas médicas, generando más de 500 mil agendamientos mensuales de consultas además de la disponibilización digital de resultados de exámenes. La aplicación también fue conectada a diversas APIs de proveedores estratégicos como Raia Drogasil, Ultragaz, TIM, AWIN, y a una plataforma propia y unificada para comerciantes, con un sistema de cashback closed loop integrado con private label y POS vinculado a la comercialización de productos y servicios en toda la red de socios.',
              'Desarrollo de Gateway y certificación PCI-DSS. Motor de recurrencia inteligente de pagos, responsable de transaccionar valores en la casa de los 10 dígitos anuales.',
              'Desarrollo de motor de crédito B2C conectado a múltiples socios, que ofrecía crédito para pequeños procedimientos odontológicos y médicos (~10 millones/año).',
              'Desarrollo de bancos PF y PJ (utilizando BaaS) integrados a todo el ecosistema de pagos.',
            ],
          },
          {
            title: 'Responsabilidades',
            items: [
              'Portales B2B y B2B2C que posibilitaban la compra de cestas de productos y servicios a los comerciantes y las BUs.',
              'Liderazgo estratégico de equipo de producto con 25 colaboradores: Product Managers, Product Owners, Analistas de Calidad y Pruebas, UX, UI, UX Writer y UX Research, definiendo y alineando alcance y roadmaps de los equipos dentro de la Business Unit.',
              'Desarrollo y ejecución de la visión de portafolio de productos, enfocándose en innovación, experiencia del cliente y crecimiento sostenible.',
              'Responsable de toda la línea de productos digitales: App B2C (Cartão de Todos), Banco PJ y PF, Gateway y Motor de pagos, Portales B2B.',
              'Participación y conducción de las reuniones estratégicas junto al C-Level (tecnología, marketing, operaciones y ventas).',
              'Análisis de datos de mercado y de comportamiento del consumidor para identificar tendencias y oportunidades de diferenciación competitiva.',
              'Gestión del ciclo de vida completo de los productos, asegurando calidad, escalabilidad y adaptación continua a las demandas del negocio.',
              'Desarrollo de colaboradores, promoviendo cultura de alto rendimiento e innovación.',
            ],
          },
        ],
        tags: ['Leadership', 'SuperApp', 'Gateway', 'Healthcare', 'Fintech'],
      },
      {
        role: 'Group Product Manager',
        company: 'Mais TODOS',
        location: 'Ribeirão Preto – SP',
        period: 'Sep/2019 – Nov/2020',
        groups: [
          {
            title: 'Principales entregas y responsabilidades',
            items: [
              'Creación y desarrollo de los primeros productos y lanzamientos de la compañía, desde el diseño e ideación hasta el avance de facturación a la escala de 1 mil millones.',
              'Contratación y liderazgo del equipo de Producto, enfocado en la mejora continua del journey del cliente y en la optimización de la experiencia omnichannel.',
              'Definición de estrategias para personalización, fidelización y aumento de la satisfacción del cliente, alineadas a las tendencias del mercado.',
              'Monitoreo y construcción de métricas de engagement, utilizando F4P, CSAT, NPS y feedbacks para direccionar mejoras e innovaciones en los productos.',
              'Promoción de cultura centrada en el cliente dentro de los equipos, incentivando decisiones basadas en datos e insights cualitativos y cuantitativos.',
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
            title: 'Principales entregas y responsabilidades',
            items: [
              'Definición de la visión de producto/proyecto y alineamiento con las necesidades de los clientes y objetivos estratégicos.',
              'Gestión y priorización del backlog, refinando requisitos junto a los equipos de desarrollo y diseño.',
              'Punto focal entre stakeholders y equipos, liderando el alineamiento de expectativas.',
              'Conducción de discovery de producto, lean inception y apoyo en decisiones estratégicas de negocio.',
              'Garantía de criterios de calidad, valor de negocio y satisfacción del usuario en el producto.',
              'Apoyo en los procesos de adopción e implantación de las soluciones junto a los clientes.',
            ],
          },
        ],
        tags: ['Product Management', 'Backlog', 'Discovery', 'Stakeholder Management'],
      },
      {
        role: 'Gerente de Proyectos de Tecnología',
        company: 'Genialsoft',
        location: 'Belo Horizonte – MG',
        period: 'Abr/2014 – Dic/2018',
        groups: [
          {
            title: 'Principales entregas y responsabilidades',
            items: [
              'Gestión y ejecución integral de proyectos de tecnología, asegurando el cumplimiento de los plazos, presupuesto y calidad establecidos.',
              'Proyectos conducidos para los segmentos industrial, alimentos, gas, seguridad y salud, para clientes como PifPaf, Promed y Gasox.',
              'Establecimiento de todo el alcance del proyecto, identificación de riesgos y elaboración de estrategias para mitigarlos, garantizando la continuidad y el éxito de las entregas.',
              'Alineamiento constante de expectativas con los clientes, follow-ups de los proyectos y gestión de la relación.',
              'Implementación de optimización de flujos y creación de módulos personalizados atendiendo a los requisitos específicos de cada cliente.',
              'Validación, homologación y entrega de las features frente al cronograma, con pruebas y validaciones de las soluciones propuestas vs. entregadas.',
            ],
          },
        ],
        tags: ['Project Management', 'B2B', 'Healthcare', 'CRM', 'Portales B2B2C', 'Industrial'],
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
        period: 'Ago/2025 – Actual',
        status: 'En curso',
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
        key: 'compras',
        title: 'Inteligência de Compras e Precificação',
        alt: 'Portada del caso de inteligencia de compras y precios',
        summary:
          'Plataforma de inteligencia de compras y precios, agnóstica a ERP, distribuidor y marketplace. La IA lee el historial de ventas y stock, prevé la demanda, dispara la cotización a los proveedores y además compara precios con los sitios de la competencia y Google Shopping — más margen, menos rupturas y decisiones en minutos, no en días.',
        challenge:
          'Comprar bien es lo que define el margen del retail. Hoy la decisión es manual y a intuición: planillas, decenas de catálogos de distribuidores, WhatsApp con representantes y cero visibilidad sobre los precios de la competencia. El resultado es capital inmovilizado en el producto equivocado, ruptura en lo que más vende y precios desalineados con el mercado.',
        solution: 'Sistema con IA que se conecta a cualquier ERP o fuente de datos y cubre la operación de punta a punta:',
        solutionItems: [
          'Previsión de demanda por producto (curva ABC, estacionalidad, rotación y cobertura de stock)',
          'Sugerencia automática del pedido ideal: qué comprar, cuánto y a qué proveedor',
          'Cotización automatizada y comparación de catálogos de distribuidores, con mejor costo por unidad considerando plazo, flete y escala',
          'Comparativo de precios de venta con sitios de la competencia y Google Shopping, con sugerencia de precio para proteger margen y competitividad',
          'Alertas de ruptura, exceso de stock y productos próximos al vencimiento',
        ],
        tags: ['Supply Chain', 'Automatización', 'Previsión de Demanda'],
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
        name: 'Product Strategy & Discovery',
        items: [
          'OKRs', 'Jobs to Be Done (JTBD)', 'Lean Startup', 'Design Thinking', 'Value Proposition Canvas',
          'Business Model Canvas', 'User Research', 'Análisis de Comportamiento en Tiempo Real (IA)',
          'Validación Predictiva de Hipótesis (IA)', 'Síntesis Automática de Feedback (IA)', 'Prototipado Cognitivo (IA)',
        ],
      },
      { name: 'Priorización', items: ['MoSCoW', 'RICE / ICE', 'WSJF', 'Opportunity Solution Tree', 'Kano'] },
      {
        name: 'Product Delivery',
        items: [
          'Requisitos objetivos y documentación lean (1 página, PRD ligero, user stories claras)',
          'Gestión de dependencias y riesgos',
          'Gestión de backlog y refinamiento continuo',
          'Planificación y conducción de sprints',
          'Feature flags, rollout gradual y validación rápida en producción',
          'Go-to-Market y lanzamiento de funcionalidades',
          'Métricas post-lanzamiento y ciclo de feedback',
          'Entrenamiento y capacitación de equipos y áreas usuarias',
          'Creación y disponibilización de materiales de apoyo (guías rápidas, FAQs, manuales de uso, videos cortos)',
          'Soporte al go-to-market y alineamiento con equipos de operaciones, CX y marketing',
        ],
      },
      {
        name: 'Datos & Análisis',
        items: [
          'Data Analytics | SQL | BigQuery', 'Google Analytics (GA360) | Mixpanel', 'A/B Testing | Cohort & Funnel Analysis',
          'Event Tracking & Schema Design', 'Attribution Modeling | LTV/CAC Modeling', 'Server-Side Tracking',
          'Feature Flags & Experimentation',
        ],
      },
      {
        name: 'IA & Machine Learning',
        items: [
          'Recomendación y Personalización', 'Aplicaciones con IA Generativa y uso avanzado de prompts',
          'Descubrimiento y pruebas de ideas con IA para validar antes de construir', 'Evaluación de modelos con métricas y ética',
          'Integración de la IA con sistemas y plataformas',
        ],
      },
      {
        name: 'Tecnología & Ingeniería',
        items: ['API, Webhook e Integraciones', 'Seguridad & Compliance (PCI-DSS, LGPD)', 'DevOps / CI-CD', 'Microservicios y Monolito'],
      },
      {
        name: 'Gestión de Proyectos',
        items: [
          'Planificación y ejecución', 'Garantía de plazos, costos y calidad', 'Liderazgo de equipos multifuncionales',
          'Enfoque en resultados tangibles', 'Monitoreo del progreso e informe de estado', 'Resolución de problemas y mitigación de riesgos',
        ],
      },
      {
        name: 'PMO',
        items: [
          'Definición de metodologías y frameworks', 'Estandarización de procesos y prácticas de gestión', 'Soporte y entrenamiento a los equipos',
          'Monitoreo de portafolio de proyectos', 'Alineamiento con los objetivos estratégicos', 'Análisis de datos e indicadores de performance',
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
    text: 'Estoy abierto a nuevas oportunidades y conversaciones sobre productos y proyectos digitales.',
    email: 'Email',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
  },
  footer: { rights: 'Todos los derechos reservados.', rss: 'RSS del blog' },
};

export default es;
