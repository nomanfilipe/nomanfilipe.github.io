import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

// Sem post publicado, a página do blog fica fora do sitemap.
const blog = new URL('./src/content/blog/', import.meta.url);
const hasPosts = readdirSync(blog)
  .filter((f) => /^[^_].*\.mdx?$/.test(f))
  .some((f) => !/^draft:\s*true/m.test(readFileSync(new URL(f, blog), 'utf8')));

// Data do último commit: o site é refeito todo dia, e uma data que muda sem mudança real faz o Google ignorá-la.
let lastmod = new Date();
try {
  const d = new Date(execSync('git log -1 --format=%cI', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim());
  if (!Number.isNaN(d.getTime())) lastmod = d;
} catch {}

export default defineConfig({
  site: 'https://filipenoman.com.br',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en', es: 'es' } },
      filter: (page) => !page.includes('/og/') && !page.endsWith('/cv/') && (hasPosts || !page.includes('/blog/')),
      // O currículo existe só em PDF (/cv/ leva até ele).
      customPages: ['', '_EN', '_ES'].map((l) => `https://filipenoman.com.br/CV_LuizFilipeNoman${l}.pdf`),
      lastmod,
    }),
  ],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
});
