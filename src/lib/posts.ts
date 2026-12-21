import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts publicados (sem rascunhos e sem datas futuras), do mais novo para o mais antigo.
 *  Rodando localmente (npm run dev), rascunhos aparecem para revisão. */
export async function getPosts(): Promise<Post[]> {
  const now = Date.now();
  const posts = await getCollection('blog', ({ data }) => {
    if (import.meta.env.DEV) return true;
    return !data.draft && data.date.valueOf() <= now;
  });
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, locale = 'pt-BR') {
  // Datas sem horário são meia-noite UTC; mostrar em UTC evita "voltar um dia".
  const hasTime = date.getUTCHours() !== 0 || date.getUTCMinutes() !== 0;
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: hasTime ? 'America/Sao_Paulo' : 'UTC',
  }).format(date);
}

export function readingTime(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function tagSlug(tag: string) {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function allTags(posts: Post[]) {
  const map = new Map<string, { name: string; count: number }>();
  for (const p of posts) {
    for (const t of p.data.tags) {
      const slug = tagSlug(t);
      const cur = map.get(slug);
      map.set(slug, { name: cur?.name ?? t, count: (cur?.count ?? 0) + 1 });
    }
  }
  return [...map.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
