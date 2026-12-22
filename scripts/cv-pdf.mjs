// Gera os PDFs do currículo a partir das páginas /cv/, /en/cv/ e /es/cv/ montadas em dist/ e depois troca
// essas páginas por um atalho para o PDF: no site, o currículo existe só em PDF.
// Usa o Chrome, que já vem no GitHub Actions.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';

const dist = 'dist';
const pdfs = [
  ['/cv/', 'CV_LuizFilipeNoman.pdf'],
  ['/en/cv/', 'CV_LuizFilipeNoman_EN.pdf'],
  ['/es/cv/', 'CV_LuizFilipeNoman_ES.pdf'],
];
const chrome = [process.env.CHROME_BIN, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']
  .filter(Boolean)
  .find((bin) => spawnSync(bin, ['--version']).status === 0);
if (!chrome) {
  console.error('[cv-pdf] Chrome não encontrado. Instale o Google Chrome ou informe o caminho em CHROME_BIN.');
  process.exit(1);
}

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = join(dist, path.endsWith('/') ? `${path}index.html` : path);
  if (!existsSync(file) || !statSync(file).isFile()) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const { port } = server.address();

for (const [page, name] of pdfs) {
  const out = join(dist, name);
  const profile = mkdtempSync(join(tmpdir(), 'cv-pdf-'));
  rmSync(out, { force: true });
  await new Promise((done, fail) => {
    const p = spawn(chrome, [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-pdf-header-footer',
      `--user-data-dir=${profile}`, `--print-to-pdf=${out}`, `http://127.0.0.1:${port}${page}`,
    ], { stdio: 'ignore' });
    const timer = setTimeout(() => p.kill('SIGKILL'), 60_000);
    p.on('error', fail);
    p.on('exit', () => (clearTimeout(timer), done()));
  });
  rmSync(profile, { recursive: true, force: true });
  if (!existsSync(out) || statSync(out).size < 10_000) {
    console.error(`[cv-pdf] Não consegui gerar ${name}.`);
    process.exit(1);
  }
  console.log(`[cv-pdf] ${name} (${Math.round(statSync(out).size / 1024)} KB)`);
}
server.close();

for (const [page, name] of pdfs) {
  writeFileSync(
    join(dist, page, 'index.html'),
    `<!doctype html><meta charset="utf-8"><title>CV | Luiz Filipe Noman</title><link rel="canonical" href="https://filipenoman.com.br/${name}"><meta http-equiv="refresh" content="0; url=/${name}"><a href="/${name}">${name}</a>\n`,
  );
}
