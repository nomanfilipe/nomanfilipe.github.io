import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../lib/posts';
import { ogImage } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return [
    { params: { slug: 'site' }, props: { title: 'Agentes de IA e produtos digitais do zero à escala', kicker: 'SaaS, fintech, saúde e e-commerce' } },
    { params: { slug: 'site-en' }, props: { title: 'AI agents and digital products from zero to scale', kicker: 'SaaS, fintech, healthcare and e-commerce' } },
    { params: { slug: 'site-es' }, props: { title: 'Agentes de IA y productos digitales de cero a escala', kicker: 'SaaS, fintech, salud y e-commerce' } },
    { params: { slug: 'blog' }, props: { title: 'Blog: produto, IA e o que estou construindo', kicker: 'Blog' } },
    ...posts.map((p) => ({
      params: { slug: `blog-${p.id}` },
      props: { title: p.data.title, kicker: 'Blog' },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await ogImage({ title: props.title as string, kicker: props.kicker as string });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
