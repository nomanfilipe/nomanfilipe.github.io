import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../lib/posts';
import { ogImage } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return [
    { params: { slug: 'site' }, props: { title: '14 anos construindo produtos digitais em SaaS conversacional, fintech e varejo', kicker: 'Portfólio e blog' } },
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
