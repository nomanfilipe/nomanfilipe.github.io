import type { APIRoute } from 'astro';
import { site } from '../i18n/shared';
import pt from '../i18n/pt';
import { extra } from '../i18n/extra';

// Resumo do site para assistentes e buscadores de IA (padrão llms.txt).
export const GET: APIRoute = () => {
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
    `- [Portfólio (português)](${site.url}/): experiência, AI cases, formação, skills, depoimentos e FAQ`,
    `- [Portfolio (English)](${site.url}/en/)`,
    `- [Portafolio (español)](${site.url}/es/)`,
    `- [Currículo em texto](${site.url}/cv/): versão de uma coluna, própria para ATS`,
    `- [Resume (English)](${site.url}/en/cv/)`,
    `- [Currículo em PDF](${site.url}${site.cv})`,
    `- [Blog](${site.url}/blog/): produto, IA e bastidores`,
    '',
    '## Dados estruturados',
    '',
    `- [Perfil completo em Markdown](${site.url}/llms-full.txt)`,
    `- [JSON Resume](${site.url}/resume.json)`,
    `- [RSS do blog](${site.url}/rss.xml)`,
    '',
    '## Contato',
    '',
    `- LinkedIn: ${site.linkedin}`,
    `- WhatsApp: ${site.whatsappLabel}`,
    ...(site.email ? [`- E-mail: ${site.email}`] : []),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
