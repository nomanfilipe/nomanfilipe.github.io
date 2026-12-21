// Publica no LinkedIn os posts novos do blog que têm `linkedin: true` (ou um texto) no cabeçalho.
// Roda no GitHub Actions depois de cada deploy. Também dá para rodar local:
//   node scripts/linkedin.mjs                  (publica; precisa do token na variável de ambiente abaixo)
//   DRY_RUN=true node scripts/linkedin.mjs     (só mostra o que faria)
//
// Variáveis:
//   LINKEDIN_ACCESS_TOKEN  token com os escopos openid, profile e w_member_social (expira em 60 dias)
//   LINKEDIN_AUTHOR_URN    opcional, ex.: urn:li:person:AbC123 (se vazio, é descoberto pelo token)
//   LINKEDIN_VERSION       opcional, versão da API no formato AAAAMM (padrão abaixo)
//   SITE_URL               opcional, padrão https://filipenoman.com.br
//   MAX_AGE_DAYS           opcional, só publica posts com até N dias (padrão 7), para não
//                          despejar posts antigos de uma vez quando a integração for ligada.
//   DRY_RUN                "true" para simular

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BLOG_DIR = join(root, 'src/content/blog');
const STATE = join(root, '.github/linkedin/publicados.json');
const SITE = (process.env.SITE_URL || 'https://filipenoman.com.br').replace(/\/$/, '');
const VERSION = process.env.LINKEDIN_VERSION || '202609';
const TOKEN = process.env.LINKEDIN_ACCESS_TOKEN || '';
const DRY = String(process.env.DRY_RUN || '').toLowerCase() === 'true';
const MAX_AGE_DAYS = Number(process.env.MAX_AGE_DAYS || 7);

const log = (...a) => console.log(...a);
const warn = (msg) => console.log(`::warning::${msg}`);
const fail = (msg) => {
  console.log(`::error::${msg}`);
  process.exit(1);
};

// ---------- posts pendentes ----------
const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};
const now = Date.now();
const pending = readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  .map((f) => {
    const { data } = matter(readFileSync(join(BLOG_DIR, f), 'utf8'));
    return { slug: f.replace(/\.md$/, ''), data, date: new Date(data.date) };
  })
  .filter(({ slug, data, date }) => {
    if (!data.linkedin || data.draft) return false;
    if (state[slug]) return false;
    if (date.valueOf() > now) return false; // agendado para o futuro
    const ageDays = (now - date.valueOf()) / 86_400_000;
    if (ageDays > MAX_AGE_DAYS) {
      log(`Pulando "${slug}": tem ${Math.floor(ageDays)} dias (limite ${MAX_AGE_DAYS}).`);
      return false;
    }
    return true;
  })
  .sort((a, b) => a.date - b.date);

if (pending.length === 0) {
  log('Nenhum post novo para o LinkedIn.');
  process.exit(0);
}
log(`Posts para publicar no LinkedIn: ${pending.map((p) => p.slug).join(', ')}`);

if (!TOKEN && !DRY) {
  warn('LINKEDIN_ACCESS_TOKEN não configurado: os posts não foram para o LinkedIn. Veja o README, seção LinkedIn.');
  process.exit(0);
}

// ---------- API ----------
const headers = (extra = {}) => ({
  Authorization: `Bearer ${TOKEN}`,
  'Linkedin-Version': VERSION,
  'X-Restli-Protocol-Version': '2.0.0',
  ...extra,
});

async function authorUrn() {
  if (process.env.LINKEDIN_AUTHOR_URN) return process.env.LINKEDIN_AUTHOR_URN;
  const r = await fetch('https://api.linkedin.com/v2/userinfo', { headers: { Authorization: `Bearer ${TOKEN}` } });
  if (r.status === 401) fail('O token do LinkedIn expirou ou é inválido. Gere outro e atualize o secret LINKEDIN_ACCESS_TOKEN.');
  if (!r.ok) fail(`Não consegui identificar o autor no LinkedIn (${r.status}): ${await r.text()}`);
  const { sub } = await r.json();
  return `urn:li:person:${sub}`;
}

// Texto do LinkedIn ("little text"): estes caracteres precisam de barra invertida.
const escapeText = (s) => s.replace(/[\\|{}@[\]()<>#*_~]/g, (c) => `\\${c}`);
const hashtag = (h) => `{hashtag|\\#|${String(h).replace(/^#/, '').replace(/[^\p{L}\p{N}_]/gu, '')}}`;

async function waitLive(url) {
  for (let i = 0; i < 12; i++) {
    const r = await fetch(url, { method: 'GET', redirect: 'follow' }).catch(() => null);
    if (r?.ok) return true;
    await new Promise((res) => setTimeout(res, 15_000));
  }
  return false;
}

async function uploadImage(owner, imageUrl) {
  const img = await fetch(imageUrl);
  if (!img.ok) throw new Error(`imagem ${imageUrl} respondeu ${img.status}`);
  const bytes = Buffer.from(await img.arrayBuffer());
  const init = await fetch('https://api.linkedin.com/rest/images?action=initializeUpload', {
    method: 'POST',
    headers: headers({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ initializeUploadRequest: { owner } }),
  });
  if (!init.ok) throw new Error(`initializeUpload ${init.status}: ${await init.text()}`);
  const { value } = await init.json();
  const put = await fetch(value.uploadUrl, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/octet-stream' },
    body: bytes,
  });
  if (!put.ok) throw new Error(`upload ${put.status}: ${await put.text()}`);
  return value.image;
}

// ---------- publicar ----------
const author = DRY && !TOKEN ? 'urn:li:person:SIMULACAO' : await authorUrn();
let published = 0;

for (const { slug, data, date } of pending) {
  const url = `${SITE}/blog/${slug}/`;
  const base = typeof data.linkedin === 'string' ? data.linkedin : data.description;
  const tags = (data.hashtags || []).map(hashtag).join(' ');
  const commentary = escapeText(base) + (tags ? `\n\n${tags}` : '');
  const imageUrl = data.cover ? `${SITE}${data.cover}` : `${SITE}/og/blog-${slug}.png`;

  const body = {
    author,
    commentary,
    visibility: 'PUBLIC',
    distribution: { feedDistribution: 'MAIN_FEED', targetEntities: [], thirdPartyDistributionChannels: [] },
    content: { article: { source: url, title: data.title, description: data.description } },
    lifecycleState: 'PUBLISHED',
    isReshareDisabledByAuthor: false,
  };

  if (DRY) {
    log(`\n[simulação] ${slug}\n${JSON.stringify(body, null, 2)}\nimagem: ${imageUrl}`);
    continue;
  }

  if (!(await waitLive(url))) {
    warn(`"${slug}" ainda não está no ar em ${url}; tento de novo no próximo deploy.`);
    continue;
  }

  try {
    body.content.article.thumbnail = await uploadImage(author, imageUrl);
  } catch (e) {
    warn(`Post "${slug}" vai sem imagem: ${e.message}`);
  }

  const r = await fetch('https://api.linkedin.com/rest/posts', {
    method: 'POST',
    headers: headers({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(body),
  });
  if (r.status === 401) fail('O token do LinkedIn expirou. Gere outro e atualize o secret LINKEDIN_ACCESS_TOKEN.');
  if (!r.ok) {
    warn(`Falha ao publicar "${slug}" (${r.status}): ${await r.text()}`);
    continue;
  }
  const urn = r.headers.get('x-restli-id') || '';
  state[slug] = {
    urn,
    link: urn ? `https://www.linkedin.com/feed/update/${urn}/` : '',
    publicadoEm: new Date().toISOString(),
    dataDoPost: date.toISOString(),
  };
  published++;
  log(`Publicado no LinkedIn: ${slug} ${state[slug].link}`);
}

if (published > 0) {
  mkdirSync(dirname(STATE), { recursive: true });
  writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
}
