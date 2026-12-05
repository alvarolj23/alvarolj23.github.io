// Social preview image (1200 x 630) rendered at build time with satori + resvg.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { content, type Lang } from './content';

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export async function ogPng(lang: Lang): Promise<Buffer> {
  const c = content(lang);
  const spans = c.run.spans;
  const total = 2150;
  let t = 0;
  const bars = spans.map((s, i) => {
    const start = i === 0 ? 0 : i === spans.length - 1 ? total - s.ms : 420 + (i - 1) * 90;
    t = Math.max(t, start + s.ms);
    return h('div', { display: 'flex', alignItems: 'center', height: 26 }, [
      h('div', { width: 200, fontFamily: 'Plex Mono', fontSize: 18, color: '#94acb2' }, s.name),
      h('div', { display: 'flex', position: 'relative', width: 420, height: 12, background: '#1b3a44', borderRadius: 2 }, [
        h('div', {
          position: 'absolute', left: (start / total) * 420, width: (s.ms / total) * 420, height: 12,
          background: i === 1 ? '#f2a93b' : '#6ed3bf', borderRadius: 2,
        }),
      ]),
    ]);
  });

  const tree = h(
    'div',
    {
      width: 1200, height: 630, display: 'flex', flexDirection: 'column', position: 'relative',
      padding: '56px 72px', background: '#0e1f27', color: '#e3ecec', fontFamily: 'Plex Sans',
    },
    [
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { fontFamily: 'Plex Condensed', fontSize: 100, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }, c.profile.name),
        h('div', { fontSize: 36, marginTop: 22, color: '#e3ecec' }, `${c.profile.headline}.`),
        h('div', { fontSize: 30, marginTop: 6, color: '#94acb2' }, `${c.profile.tagline}.`),
      ]),
      h('div', { position: 'absolute', left: 72, width: 1056, top: 418, height: 156, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }, [
        h('div', { display: 'flex', flexDirection: 'column' }, bars),
        h('div', { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }, [
          h('div', { fontSize: 24, color: '#94acb2' }, 'Toyota Motor Europe, Azelis'),
          h('div', { fontFamily: 'Plex Mono', fontSize: 24, color: '#f2a93b' }, 'alvarolj23.github.io'),
        ]),
      ]),
    ],
  );

  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Plex Sans', data: font('@fontsource/ibm-plex-sans', 'ibm-plex-sans-latin-400-normal.woff'), weight: 400, style: 'normal' },
      { name: 'Plex Condensed', data: font('@fontsource/ibm-plex-sans-condensed', 'ibm-plex-sans-condensed-latin-700-normal.woff'), weight: 700, style: 'normal' },
      { name: 'Plex Mono', data: font('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff'), weight: 400, style: 'normal' },
    ],
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
