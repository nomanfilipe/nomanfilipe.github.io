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
  { name: 'Schibsted', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Schibsted', data: font(600), weight: 600 as const, style: 'normal' as const },
  { name: 'Schibsted', data: font(500), weight: 500 as const, style: 'normal' as const },
];

const INK = '#08090A';
const BLUE = '#7B9CFF';
const FLARE = '#F7F8F8';
const MUTED = '#8A8F98';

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
      background: INK,
      color: '#FFFFFF',
      padding: '64px 72px',
      fontFamily: 'Schibsted',
    },
    [
      h('div', { display: 'flex', alignItems: 'center', width: '100%' }, [
        h('div', { width: 44, height: 8, background: BLUE, borderRadius: 2, marginRight: 18 }),
        h('div', { display: 'flex', fontSize: 28, color: MUTED, fontWeight: 400 }, opts.kicker),
      ]),
      h('div', { display: 'flex', flexGrow: 1, alignItems: 'center', width: '100%' }, [
        h('div', { display: 'flex', width: 1000, fontSize: size, fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.04em', color: '#F7F8F8' }, opts.title),
      ]),
      h('div', { display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 26 }, [
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { display: 'flex', fontWeight: 600 }, 'Luiz Filipe Noman'),
          h('div', { display: 'flex', color: MUTED, marginTop: 4 }, opts.footer ?? 'AI Product Lead | Group Product Manager'),
        ]),
        h('div', { display: 'flex', color: FLARE, fontWeight: 600 }, 'filipenoman.com.br'),
      ]),
    ],
  );
  // satori aceita esse formato de árvore (o mesmo que o JSX gera).
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
