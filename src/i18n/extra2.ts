// Textos do layout no estilo Linear (anúncio, empresas, bento de resultados, introduções), por idioma.
import type { Lang } from './shared';

export type Extra2 = {
  announcement: { badge: string; text: string };
  companies: string;
  heroSecondary: string;
  bento: { title: string; intro: string; cards: { v: string; t: string; d: string; w: string }[] };
  intros: { experience: string; skills: string; education: string };
};

export const companies = ['Octadesk', 'LWSA', 'Loja do Mecânico', 'Mais TODOS', 'Cartão de TODOS', 'Genialsoft'];

const pt: Extra2 = {
  announcement: { badge: 'Novo', text: 'WOZ 4 no ar: +30 p.p. na resolução de conversas' },
  companies: 'Empresas onde construí produtos',
  heroSecondary: 'Ver trajetória',
  bento: {
    title: 'Resultados que entreguei',
    intro: 'Impacto medido em produtos de IA, pagamentos e varejo.',
    cards: [
      { v: '+30 p.p.', t: 'Resolução de conversas', d: 'WOZ 4, o novo motor de agentes de IA da Octadesk, com tool-calling nativo e memória de sessão.', w: 'Octadesk' },
      { v: '−30%', t: 'Custo mensal do produto', d: 'Arquitetura de prompt único no lugar de uma cadeia de micro-prompts.', w: 'Octadesk' },
      { v: '5M+', t: 'Usuários no SuperApp', d: 'Wallet B2C do Cartão de TODOS criada do zero, com 20 milhões de beneficiários.', w: 'Mais TODOS' },
      { v: 'R$ 900k', t: 'Economia por ano', d: 'Ficha técnica própria com IA e 28% menos tempo no cadastro de produtos.', w: 'Loja do Mecânico' },
      { v: '+316%', t: 'Avaliações por mês', d: 'Reviews com fotos, vídeos e resumos gerados por IA.', w: 'Loja do Mecânico' },
      { v: '+30%', t: 'Vendas B2B', d: 'Motor de crédito próprio para clientes empresariais.', w: 'Loja do Mecânico' },
    ],
  },
  intros: {
    experience: 'Do zero a milhões de usuários: produtos digitais em SaaS, fintech, saúde e varejo.',
    skills: 'Como transformo estratégia em produto que roda.',
    education: 'Formação acadêmica, certificações e cursos.',
  },
};

const en: Extra2 = {
  announcement: { badge: 'New', text: 'WOZ 4 is live: +30 p.p. in conversation resolution' },
  companies: 'Where I have built products',
  heroSecondary: 'See my career',
  bento: {
    title: 'Results I delivered',
    intro: 'Measured impact across AI, payments and retail products.',
    cards: [
      { v: '+30 p.p.', t: 'Conversation resolution', d: "WOZ 4, Octadesk's new AI agent engine, with native tool calling and session memory.", w: 'Octadesk' },
      { v: '−30%', t: 'Monthly product cost', d: 'A single-prompt architecture replacing a chain of micro-prompts.', w: 'Octadesk' },
      { v: '5M+', t: 'SuperApp users', d: 'Cartão de TODOS B2C wallet built from scratch, serving 20 million beneficiaries.', w: 'Mais TODOS' },
      { v: 'R$ 900k', t: 'Saved per year', d: 'In-house AI product datasheet and 28% less time to register products.', w: 'Loja do Mecânico' },
      { v: '+316%', t: 'Reviews per month', d: 'Reviews with photos, videos and AI-generated summaries.', w: 'Loja do Mecânico' },
      { v: '+30%', t: 'B2B sales', d: 'Proprietary credit engine for business customers.', w: 'Loja do Mecânico' },
    ],
  },
  intros: {
    experience: 'From zero to millions of users: digital products in SaaS, fintech, health and retail.',
    skills: 'How I turn strategy into shipped product.',
    education: 'Degrees, certifications and courses.',
  },
};

const es: Extra2 = {
  announcement: { badge: 'Nuevo', text: 'WOZ 4 en producción: +30 p.p. en la resolución de conversaciones' },
  companies: 'Empresas donde construí productos',
  heroSecondary: 'Ver trayectoria',
  bento: {
    title: 'Resultados que entregué',
    intro: 'Impacto medido en productos de IA, pagos y retail.',
    cards: [
      { v: '+30 p.p.', t: 'Resolución de conversaciones', d: 'WOZ 4, el nuevo motor de agentes de IA de Octadesk, con tool-calling nativo y memoria de sesión.', w: 'Octadesk' },
      { v: '−30%', t: 'Costo mensual del producto', d: 'Arquitectura de prompt único en lugar de una cadena de micro-prompts.', w: 'Octadesk' },
      { v: '5M+', t: 'Usuarios en el SuperApp', d: 'Wallet B2C de Cartão de TODOS creada desde cero, con 20 millones de beneficiarios.', w: 'Mais TODOS' },
      { v: 'R$ 900k', t: 'Ahorro por año', d: 'Ficha técnica propia con IA y 28% menos tiempo en el registro de productos.', w: 'Loja do Mecânico' },
      { v: '+316%', t: 'Evaluaciones por mes', d: 'Reviews con fotos, videos y resúmenes generados por IA.', w: 'Loja do Mecânico' },
      { v: '+30%', t: 'Ventas B2B', d: 'Motor de crédito propio para clientes empresariales.', w: 'Loja do Mecânico' },
    ],
  },
  intros: {
    experience: 'De cero a millones de usuarios: productos digitales en SaaS, fintech, salud y retail.',
    skills: 'Cómo convierto estrategia en producto funcionando.',
    education: 'Formación académica, certificaciones y cursos.',
  },
};

export const extra2: Record<Lang, Extra2> = { pt, en, es };
