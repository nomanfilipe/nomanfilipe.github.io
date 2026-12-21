import type { APIRoute } from 'astro';
import pt from '../i18n/pt';
import en from '../i18n/en';
import { profileMarkdown } from '../lib/profileText';

// Perfil completo em Markdown (português e inglês) para buscadores de IA.
export const GET: APIRoute = () => {
  const body = `${profileMarkdown(pt)}\n---\n\n${profileMarkdown(en)}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
