import type { APIRoute } from 'astro';
import pt from '../i18n/pt';
import { jsonResume } from '../lib/profileText';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(jsonResume(pt), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
