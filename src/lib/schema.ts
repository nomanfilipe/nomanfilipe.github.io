// Dados estruturados (JSON-LD) para o Google e para buscadores de IA (GEO).
import { site, certifications, caseImages, htmlLang, homePath, cvPath, ogSite, type Lang } from '../i18n/shared';
import { updatedAt } from './updated';
import type { Content } from '../i18n/types';
import { extra } from '../i18n/extra';
import { home } from '../i18n/home';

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
    jobTitle: ['AI Product Lead', 'AI Domain Product Lead', 'Head de Produto', 'Head of Product', 'Product Lead'],
    description: x.summary.text,
    url: site.url,
    image: `${site.url}${ogSite[t.lang]}`,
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

const website = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  alternateName: site.shortName,
  inLanguage: ['pt-BR', 'en', 'es'],
  publisher: { '@id': personId },
};

export function homeGraph(t: Content, lang: Lang) {
  const url = new URL(homePath[lang], site.url).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: htmlLang[lang],
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': personId },
        dateModified: updatedAt.toISOString(),
      },
      person(t),
      {
        // As mesmas perguntas que aparecem na página.
        '@type': 'FAQPage',
        '@id': `${url}#perguntas`,
        inLanguage: htmlLang[lang],
        isPartOf: { '@id': website['@id'] },
        about: { '@id': personId },
        mainEntity: extra[lang].faq.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#cases`,
        name: home[lang].cases.title,
        itemListElement: home[lang].cases.items.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: c.title,
            description: c.text,
            ...(c.link ? { url: c.link } : {}),
            image: `${site.url}${caseImages[c.key].src}`,
            creator: { '@id': personId },
          },
        })),
      },
    ],
  };
}

export function cvGraph(t: Content, lang: Lang) {
  const url = new URL(cvPath[lang], site.url).href;
  const cv = extra[lang].cv;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: cv.title,
        description: cv.description,
        inLanguage: htmlLang[lang],
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': personId },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        dateModified: updatedAt.toISOString(),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.name, item: new URL(homePath[lang], site.url).href },
          { '@type': 'ListItem', position: 2, name: cv.nav, item: url },
        ],
      },
      person(t),
    ],
  };
}
