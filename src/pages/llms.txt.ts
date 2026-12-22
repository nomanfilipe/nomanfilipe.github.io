import type { APIRoute } from 'astro';
import { site } from '../i18n/shared';
import pt from '../i18n/pt';
import { extra } from '../i18n/extra';
import { getPosts } from '../lib/posts';

// Resumo do site para assistentes e buscadores de IA (padrão llms.txt).
export const GET: APIRoute = async () => {
  const hasPosts = (await getPosts()).length > 0;
  const x = extra.pt;
  const body = [
    `# ${site.name}`,
    '',
    `> ${pt.hero.role}. ${x.summary.text}`,
    '',
    ...x.summary.facts.map((f) => `- ${f.label}: ${f.value}`),
    '',
    '## Páginas',
    '',
    `- [Portfólio (português)](${site.url}/): o que ele entrega, trajetória, AI cases, formação, recomendações e perguntas frequentes`,
    `- [Portfolio (English)](${site.url}/en/)`,
    `- [Portafolio (español)](${site.url}/es/)`,
    `- [Currículo em texto](${site.url}/cv/): experiência completa, competências, formação e certificações`,
    `- [Resume (English)](${site.url}/en/cv/)`,
    `- [CV (español)](${site.url}/es/cv/)`,
    `- PDF: [português](${site.url}${site.cv.pt}), [English](${site.url}${site.cv.en}), [español](${site.url}${site.cv.es})`,
    ...(hasPosts ? [`- [Blog](${site.url}/blog/): produto, IA e bastidores`] : []),
    '',
    '## Dados estruturados',
    '',
    `- [Perfil completo em Markdown](${site.url}/llms-full.txt)`,
    `- [JSON Resume](${site.url}/resume.json)`,
    `- [JSON Resume (English)](${site.url}/en/resume.json)`,
    ...(hasPosts ? [`- [RSS do blog](${site.url}/rss.xml)`] : []),
    '',
    `## ${x.faq.title}`,
    '',
    ...x.faq.items.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Contato',
    '',
    `- LinkedIn: ${site.linkedin}`,
    `- WhatsApp: ${site.whatsappLabel}`,
    ...(site.email ? [`- E-mail: ${site.email}`] : []),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
