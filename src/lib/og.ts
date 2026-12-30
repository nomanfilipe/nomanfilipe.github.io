// Gera as imagens de compartilhamento (1200x630) usadas pelo LinkedIn e outras redes.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const fontDir = join(dirname(require.resolve('@fontsource/inter/package.json')), 'files');
const font = (w: number) => readFileSync(join(fontDir, `inter-latin-${w}-normal.woff`));
const fonts = [
  { name: 'Inter', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font(600), weight: 600 as const, style: 'normal' as const },
  { name: 'Inter', data: font(500), weight: 500 as const, style: 'normal' as const },
];

const PAPER = '#FFFFFF';
const INK = '#16181D';
const ACCENT = '#2B47D9';
const MUTED = '#62666F';

type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): El => ({
  type,
  props: { style, children },
});

export async function ogImage(opts: { title: string; kicker: string; footer?: string }) {
  const size = opts.title.length > 90 ? 52 : opts.title.length > 60 ? 60 : 70;
  const tree = h(
    'div',
    {
      // satori soma o padding ao tamanho: 1056 + 2*72 = 1200 e 502 + 2*64 = 630
      width: 1056,
      height: 502,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      background: PAPER,
      color: INK,
      padding: '64px 72px',
      fontFamily: 'Inter',
    },
    [
      h('div', { display: 'flex', alignItems: 'center', width: '100%' }, [
        h('div', { width: 44, height: 8, background: ACCENT, borderRadius: 2, marginRight: 18 }),
        h('div', { display: 'flex', fontSize: 28, color: MUTED, fontWeight: 400 }, opts.kicker),
      ]),
      h('div', { display: 'flex', flexGrow: 1, alignItems: 'center', width: '100%' }, [
        h('div', { display: 'flex', width: 1000, fontSize: size, fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.035em', color: INK }, opts.title),
      ]),
      h('div', { display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 26 }, [
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { display: 'flex', fontWeight: 600 }, 'Luiz Filipe Noman'),
          h('div', { display: 'flex', color: MUTED, marginTop: 4 }, opts.footer ?? 'AI Product Lead | Head de Produto'),
        ]),
        h('div', { display: 'flex', color: ACCENT, fontWeight: 600 }, 'filipenoman.com.br'),
      ]),
    ],
  );
  // satori aceita esse formato de árvore (o mesmo que o JSX gera).
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

/** Prévia do link do site (WhatsApp, LinkedIn): só nome, cargo e três números (o resto vai no texto do link), legível no tamanho de um celular. */
export async function ogPerfil(opts: { role: string; facts: { value: string; label: string }[] }) {
  const tree = h(
    'div',
    { width: 1072, height: 510, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#111F4D', color: '#FFFFFF', padding: '60px 64px', fontFamily: 'Inter' },
    [
      h('div', { display: 'flex', flexDirection: 'column', width: '100%' }, [
        h('div', { display: 'flex', fontSize: 122, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.05, marginLeft: -6 }, 'Luiz Filipe Noman'),
        h('div', { display: 'flex', fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', color: '#A9BBFF', marginTop: 20 }, opts.role),
      ]),
      h(
        'div',
        { display: 'flex', width: '100%', justifyContent: 'space-between' },
        opts.facts.map((f) =>
          h('div', { display: 'flex', flexDirection: 'column' }, [
            h('div', { display: 'flex', fontSize: 27, color: '#A9B4DA', marginBottom: 10, whiteSpace: 'nowrap' }, f.label),
            h('div', { display: 'flex', fontSize: 60, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.05, whiteSpace: 'nowrap' }, f.value),
          ]),
        ),
      ),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
