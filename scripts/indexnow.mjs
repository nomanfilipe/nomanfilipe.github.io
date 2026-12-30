// Avisa o Bing (e, por ele, o ChatGPT Search e o Copilot), o Yandex e outros buscadores do IndexNow de que o site
// mudou, para reindexarem logo em vez de esperar a próxima visita. Lê as páginas do sitemap publicado.
// A chave é pública por desenho: fica em public/<chave>.txt e só prova que o domínio é nosso.
import { readdirSync } from 'node:fs';

const host = 'filipenoman.com.br';
const key = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) {
  console.log('[indexnow] sem chave em public/, nada a fazer.');
  process.exit(0);
}
const sitemap = await fetch(`https://${host}/sitemap-0.xml`).then((r) => (r.ok ? r.text() : ''));
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) {
  console.log('[indexnow] sitemap vazio ou fora do ar, nada enviado.');
  process.exit(0);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
// 200 e 202 são aceitos. Qualquer outro código só fica no log: o site já está no ar de qualquer jeito.
console.log(`[indexnow] ${urlList.length} páginas enviadas, resposta ${res.status}.`);
