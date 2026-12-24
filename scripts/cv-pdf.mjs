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

// O Chrome só grava o título nas propriedades do PDF. Aqui entram autor, assunto e palavras-chave, tirados das
// meta tags da página: é o que alguns ATS e ferramentas de IA leem antes do texto. Atualização incremental: o
// arquivo original fica intacto e o novo bloco de propriedades vai no fim, como prevê o padrão PDF.
const meta = (html, name) =>
  (html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`))?.[1] ?? '')
    .replace(/&quot;|&#34;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const pdfText = (s) => `<FEFF${[...Buffer.from(s, 'utf16le').swap16()].map((b) => b.toString(16).padStart(2, '0')).join('')}>`;
for (const [page, name] of pdfs) {
  const file = join(dist, name);
  const pdf = readFileSync(file);
  const raw = pdf.toString('latin1');
  const tail = raw.slice(raw.lastIndexOf('trailer'));
  const [size, root, info, prev] = [/\/Size (\d+)/, /\/Root (\d+ \d+ R)/, /\/Info (\d+) 0 R/, /startxref\s+(\d+)/].map((r) => tail.match(r)?.[1]);
  const at = info ? raw.indexOf(`\n${info} 0 obj\n<<`) : -1;
  if (!size || !root || !prev || at < 0) {
    console.warn(`[cv-pdf] ${name}: propriedades não atualizadas (estrutura do PDF mudou).`);
    continue;
  }
  const html = readFileSync(join(dist, page, 'index.html'), 'utf8');
  const start = raw.indexOf('<<', at) + 2;
  const fields = raw.slice(start, raw.indexOf('>>\nendobj', start));
  const extra = [['Author', 'author'], ['Subject', 'description'], ['Keywords', 'keywords']]
    .map(([key, tag]) => `/${key} ${pdfText(meta(html, tag))}`)
    .join('\n');
  const object = `\n${info} 0 obj\n<<${fields}\n${extra}>>\nendobj\n`;
  const offset = pdf.length + 1;
  const xref = `xref\n${info} 1\n${String(offset).padStart(10, '0')} 00000 n \ntrailer\n<</Size ${size}\n/Root ${root}\n/Info ${info} 0 R\n/Prev ${prev}>>\nstartxref\n${pdf.length + object.length}\n%%EOF\n`;
  writeFileSync(file, Buffer.concat([pdf, Buffer.from(object + xref, 'latin1')]));
}

for (const [page, name] of pdfs) {
  writeFileSync(
    join(dist, page, 'index.html'),
    `<!doctype html><meta charset="utf-8"><title>CV | Luiz Filipe Noman</title><link rel="canonical" href="https://filipenoman.com.br/${name}"><meta http-equiv="refresh" content="0; url=/${name}"><a href="/${name}">${name}</a>\n`,
  );
}
