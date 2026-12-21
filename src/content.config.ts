import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada arquivo .md em src/content/blog vira um post.
// O nome do arquivo é o endereço: meu-post.md -> /blog/meu-post/
// Arquivos que começam com _ (como _modelo.md) são ignorados.
const blog = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Imagem de capa opcional, salva em public/blog/ (ex.: /blog/minha-capa.jpg). */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** true = não aparece no site. */
    draft: z.boolean().default(false),
    /** true = publica no LinkedIn com a descrição; texto = publica com esse texto. */
    linkedin: z.union([z.boolean(), z.string()]).default(false),
    /** Hashtags para o post do LinkedIn, sem o #. */
    hashtags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
