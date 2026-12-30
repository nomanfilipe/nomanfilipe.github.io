import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../lib/posts';
import { ogImage, ogPerfil } from '../../lib/og';

// Prévia da página inicial em cada idioma. Ao mudar o conteúdo, troque também o nome do arquivo
// (aqui e em ogSite, no shared.ts): WhatsApp e LinkedIn guardam a imagem antiga pelo endereço.
const perfil = {
  'perfil-pt': {
    role: 'AI Product Lead | Head de Produto',
    facts: [
      { label: 'Usuários impactados', value: '5 mi+' },
      { label: 'Já montei e liderei times de até', value: '25 pessoas' },
      { label: 'Em gestão de produtos', value: '10+ anos' },
    ],
  },
  'perfil-en': {
    role: 'AI Product Lead | Head of Product',
    facts: [
      { label: 'Users reached', value: '5M+' },
      { label: 'Built and led teams of up to', value: '25 people' },
      { label: 'In product management', value: '10+ years' },
    ],
  },
  'perfil-es': {
    role: 'AI Product Lead | Head de Producto',
    facts: [
      { label: 'Usuarios impactados', value: '5 M+' },
      { label: 'Armé y lideré equipos de hasta', value: '25 personas' },
      { label: 'En gestión de productos', value: '10+ años' },
    ],
  },
};

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return [
    ...Object.entries(perfil).map(([slug, p]) => ({ params: { slug }, props: { perfil: p } })),
    { params: { slug: 'blog' }, props: { title: 'Blog: produto, IA e o que estou construindo', kicker: 'Blog' } },
    ...posts.map((p) => ({
      params: { slug: `blog-${p.id}` },
      props: { title: p.data.title, kicker: 'Blog' },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = props.perfil ? await ogPerfil(props.perfil as Parameters<typeof ogPerfil>[0]) : await ogImage({ title: props.title as string, kicker: props.kicker as string, footer: props.footer as string | undefined });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
