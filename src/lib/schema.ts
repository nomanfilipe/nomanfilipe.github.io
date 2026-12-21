// Dados estruturados (JSON-LD) para o Google e para buscadores de IA (GEO).
import { site, certifications, htmlLang, homePath, type Lang } from '../i18n/shared';
import type { Content } from '../i18n/types';
import { extra } from '../i18n/extra';

export const personId = `${site.url}/#person`;

export function person(t: Content) {
  const x = extra[t.lang];
  const edu = t.education.academic;
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    alternateName: ['Filipe Noman', 'Luiz Filipe'],
    givenName: 'Luiz Filipe',
    familyName: 'Noman',
    jobTitle: ['AI Product Lead', 'Group Product Manager'],
    description: x.summary.text,
    url: site.url,
    image: `${site.url}/og/site.png`,
    ...(site.email ? { email: `mailto:${site.email}` } : {}),
    worksFor: {
      '@type': 'Organization',
      name: site.employer.name,
      url: site.employer.url,
      parentOrganization: { '@type': 'Organization', name: site.employer.parent },
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'AI Product Lead',
      occupationLocation: { '@type': 'Country', name: 'Brasil' },
      skills: t.skills.groups.flatMap((g) => g.items).slice(0, 40).join(', '),
    },
    alumniOf: edu.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
    hasCredential: certifications.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.replace(/\s–\s[\d/]+$/, ''),
      credentialCategory: 'certification',
    })),
    knowsAbout: site.knowsAbout,
    knowsLanguage: [
      { '@type': 'Language', name: 'Português', alternateName: 'pt' },
      { '@type': 'Language', name: 'English', alternateName: 'en' },
      { '@type': 'Language', name: 'Español', alternateName: 'es' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    nationality: { '@type': 'Country', name: 'Brasil' },
    sameAs: [site.linkedin, site.github],
  };
}

export function homeGraph(t: Content, lang: Lang) {
  const x = extra[lang];
  const url = new URL(homePath[lang], site.url).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: ['pt-BR', 'en', 'es'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: htmlLang[lang],
        isPartOf: { '@id': `${site.url}/#website` },
        mainEntity: { '@id': personId },
        dateModified: new Date().toISOString(),
      },
      person(t),
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: htmlLang[lang],
        mainEntity: x.faq.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}
