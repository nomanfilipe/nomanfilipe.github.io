// Versões em texto do perfil para buscadores de IA (llms.txt) e para o JSON Resume.
import { site, certifications, tools } from '../i18n/shared';
import type { Content } from '../i18n/types';
import { extra } from '../i18n/extra';
import { updatedAt } from './updated';

/** Tira o destaque (**negrito**) usado no PDF. */
const plain = (s?: string) => s?.replace(/\*\*/g, '');

/** Só o ano: "Nov/2020 – Mai/2023" vira "2020 – 2023" (o site não mostra meses). */
export const yearsOnly = (period: string) => {
  const parts = period.split('–').map((x) => x.trim().replace(/^[^\d/]*\//, ''));
  return parts.length === 2 && parts[0] === parts[1] ? parts[0] : parts.join(' – ');
};

const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

export function profileMarkdown(t: Content) {
  const x = extra[t.lang];
  const out: string[] = [];
  out.push(`# ${site.name}`, '', `> ${t.hero.role}. ${x.summary.text}`, '');
  out.push(`## ${x.summary.title}`, '', ...x.summary.facts.map((f) => `- **${f.label}:** ${f.value}`), '');
  out.push(`## ${x.pipeline.results}`, '', ...t.hero.ledger.map((r) => `- ${r.value} ${r.label} (${r.where})`), '');
  out.push(`## ${t.experience.title}`, '');
  for (const j of t.experience.items) {
    out.push(`### ${j.role}, ${j.company} (${yearsOnly(j.period)})`, '', `${j.location}`, '');
    if (j.paragraphs) out.push(...j.paragraphs.flatMap((p) => [p, '']));
    for (const g of j.groups ?? []) out.push(`**${g.title}**`, '', bullets(g.items), '');
  }
  out.push(`## ${t.cases.title}`, '');
  for (const c of t.cases.items) {
    out.push(`### ${c.title}`, '', c.summary, '');
    if (c.link) out.push(`${c.link}`, '');
    out.push(`**${t.cases.challenge}:** ${c.challenge}`, '', `**${t.cases.solution}:** ${c.solution}`, '');
    if (c.solutionItems) out.push(bullets(c.solutionItems), '');
    if (c.results) out.push(`**${t.cases.results}:**`, '', bullets(c.results), '');
  }
  out.push(`## ${t.education.academicTitle}`, '', bullets(t.education.academic.map((a) => `${a.course}, ${a.school} (${yearsOnly(a.period)}, ${a.status})`)), '');
  out.push(`## ${t.education.certsTitle}`, '', bullets(certifications), '');
  out.push(`## ${t.education.coursesTitle}`, '', bullets(t.education.courses), '');
  out.push(`## ${t.skills.title}`, '', ...t.skills.groups.map((g) => `- **${g.name}:** ${g.items.join(', ')}`), '');
  out.push(`## ${t.skills.toolsTitle}`, '', tools.join(', '), '');
  out.push(`## ${t.education.languagesTitle}`, '', bullets(t.education.languages.map((l) => `${l.name}: ${l.level}`)), '');
  out.push(`## ${x.faq.title}`, '', ...x.faq.items.slice(1).flatMap((f) => [`### ${f.q}`, '', f.a, '']));
  out.push(`## ${t.contact.title}`, '');
  out.push(bullets([`LinkedIn: ${site.linkedin}`, `WhatsApp: ${site.whatsappLabel}`, ...(site.email ? [`E-mail: ${site.email}`] : []), `Site: ${site.url}`]), '');
  return out.join('\n');
}

/** JSON Resume (jsonresume.org), formato aberto lido por ferramentas de recrutamento. */
export function jsonResume(t: Content) {
  const x = extra[t.lang];
  const iso = (p: string) => {
    const m: Record<string, string> = {
      jan: '01', fev: '02', feb: '02', mar: '03', abr: '04', apr: '04', mai: '05', may: '05', jun: '06',
      jul: '07', ago: '08', aug: '08', set: '09', sep: '09', out: '10', oct: '10', nov: '11', dez: '12', dec: '12', ene: '01', dic: '12',
    };
    const r = p.trim().toLowerCase().match(/^([a-zç]{3})\w*\/(\d{2,4})$/);
    if (!r || !m[r[1]]) return undefined;
    // Só o ano, como no site.
    return r[2].length === 2 ? `20${r[2]}` : r[2];
  };
  const range = (period: string) => {
    const [a, b] = period.split('–').map((s) => s.trim());
    return { startDate: iso(a), endDate: b ? iso(b) : undefined };
  };
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: site.name,
      label: t.hero.role,
      ...(site.email ? { email: site.email } : {}),
      phone: site.whatsappLabel,
      url: site.url,
      summary: x.cv.summary,
      location: { city: site.locality, region: site.region, countryCode: site.country },
      profiles: [
        { network: 'LinkedIn', username: 'filipenoman', url: site.linkedin },
        { network: 'GitHub', username: 'nomanfilipe', url: site.github },
      ],
    },
    work: t.experience.items.map((j) => ({
      name: j.company,
      position: j.role,
      location: j.location,
      ...range(j.period),
      summary: plain(j.paragraphs?.join(' ')),
      highlights: j.groups?.flatMap((g) => g.items.map((i) => plain(i))) ?? [],
    })),
    education: t.education.academic.map((a) => ({
      institution: a.school,
      studyType: a.course,
      ...range(a.period),
    })),
    certificates: certifications.map((c) => {
      const [name, date] = c.split(' – ');
      return { name, date: date && /\d{2}\/\d{4}/.test(date) ? `${date.slice(3)}-${date.slice(0, 2)}` : date };
    }),
    skills: [...t.skills.groups.map((g) => ({ name: g.name, keywords: g.items })), { name: t.skills.toolsTitle, keywords: tools }],
    languages: t.education.languages.map((l) => ({ language: l.name, fluency: l.level })),
    projects: t.cases.items.map((c) => ({ name: c.title, description: c.summary, url: c.link, keywords: c.tags })),
    references: t.testimonials.items.map((q) => ({ name: `${q.name}, ${q.role}`, reference: q.quote })),
    meta: { canonical: `${site.url}/resume.json`, lastModified: updatedAt.toISOString() },
  };
}
