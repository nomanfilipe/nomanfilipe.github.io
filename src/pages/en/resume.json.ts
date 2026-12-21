import type { APIRoute } from 'astro';
import en from '../../i18n/en';
import { jsonResume } from '../../lib/profileText';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(jsonResume(en), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
