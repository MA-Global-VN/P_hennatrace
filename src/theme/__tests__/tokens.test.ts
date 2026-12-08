/**
 * The theme reads design/hennatrace-v1/tokens.json; these checks keep it equal to the mockup's CSS (tokens.css, what
 * Phương saw), readable (WCAG pairs the design system promises) and wired to real font files.
 */
import fs from 'fs';
import path from 'path';

import { contrastRatio } from '../contrast';
import { COLOR_NAMES, FIXED_NAMES, FONT_FAMILY, LINE_COLORS, camel, fixed, lineColorHex, palettes, radius, shadows, size, space, type } from '../tokens';

const ROOT = path.resolve(__dirname, '../../..');
const css = fs.readFileSync(path.join(ROOT, 'design/hennatrace-v1/tokens.css'), 'utf8');

/** `--name: value;` pairs of one CSS block. */
function block(selectorStart: string): Record<string, string> {
  const i = css.indexOf(selectorStart);
  if (i < 0) throw new Error(`tokens.css: ${selectorStart} not found`);
  const body = css.slice(css.indexOf('{', i) + 1, css.indexOf('}', i));
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) out[m[1]!] = m[2]!.trim();
  return out;
}

const norm = (v: string) => v.replace(/\s+/g, '').toLowerCase();

describe('tokens', () => {
  const light = block(':root, [data-theme="light"]');
  const dark = block('[data-theme="dark"]');

  it('has every themed colour of tokens.json, equal to tokens.css in both themes', () => {
    expect(COLOR_NAMES).toHaveLength(24);
    for (const n of COLOR_NAMES) {
      const k = camel(n) as keyof typeof palettes.light;
      expect([n, norm(palettes.light[k])]).toEqual([n, norm(light[n]!)]);
      expect([n, norm(palettes.dark[k])]).toEqual([n, norm(dark[n] ?? light[n]!)]);
    }
  });

  it('has the 9 fixed Trace / Lightbox / overlay colours, the overlay ones as product.md §3.4', () => {
    expect(FIXED_NAMES).toHaveLength(9);
    for (const n of FIXED_NAMES) expect([n, norm(fixed[camel(n) as keyof typeof fixed])]).toEqual([n, norm(light[n]!)]);
    expect(LINE_COLORS.map(lineColorHex)).toEqual(['#1A1A1A', '#FFFFFF', '#7A3B12', '#C62828']);
    expect(fixed.traceActive).toBe('#F2C063');
  });

  it('product.md §9 brand colours', () => {
    expect(palettes.light.paper).toBe('#FBF6EE');
    expect(palettes.dark.paper).toBe('#17110D');
    expect(palettes.light.henna).toBe('#9A4A1C');
    expect(palettes.light.ink).toBe('#2A1A10');
    expect(palettes.dark.ink).toBe('#F3E9DD');
  });

  it.each(['light', 'dark'] as const)('text pairs reach 4.5:1 (%s)', (s) => {
    const c = palettes[s];
    const pairs: [string, string, string][] = [
      ['ink/paper', c.ink, c.paper],
      ['ink/paperRaised', c.ink, c.paperRaised],
      ['inkMuted/paper', c.inkMuted, c.paper],
      ['inkMuted/paperSunken', c.inkMuted, c.paperSunken],
      ['onHenna/henna', c.onHenna, c.henna],
      ['hennaText/paper', c.hennaText, c.paper],
      ['hennaText/hennaSoft', c.hennaText, c.hennaSoft],
      ['onTurmeric/turmeric', c.onTurmeric, c.turmeric],
      ['dangerText/paperRaised', c.dangerText, c.paperRaised],
      ['onDanger/danger', c.onDanger, c.danger],
      ['onToast/toastBg', c.onToast, c.toastBg],
      ['patternInk/paperSunken', c.patternInk, c.paperSunken],
    ];
    for (const [name, fg, bg] of pairs) expect([name, contrastRatio(fg, bg) >= 4.5]).toEqual([name, true]);
    // Control borders 3:1 (WCAG 1.4.11).
    expect(contrastRatio(c.lineStrong, c.paper)).toBeGreaterThanOrEqual(3);
  });

  it('type scale = tokens.css classes, Fraunces for display / titles, Figtree for the rest', () => {
    for (const [cls, key] of [
      ['display', 'display'],
      ['title-lg', 'titleLg'],
      ['title', 'title'],
      ['heading', 'heading'],
      ['body', 'body'],
      ['label', 'label'],
      ['body-sm', 'bodySm'],
      ['caption', 'caption'],
      ['overline', 'overline'],
    ] as const) {
      const m = new RegExp(`\\.${cls} \\{[^}]*font-size: (\\d+)px; line-height: (\\d+)px; font-weight: (\\d+)`).exec(css);
      expect(m).not.toBeNull();
      expect([cls, type[key].fontSize, type[key].lineHeight]).toEqual([cls, Number(m![1]), Number(m![2])]);
      const w = Number(m![3]) as 400 | 500 | 600 | 700;
      const want = ['display', 'title-lg', 'title'].includes(cls) ? FONT_FAMILY.display : FONT_FAMILY[w];
      expect([cls, type[key].fontFamily]).toEqual([cls, want]);
    }
    expect(type.overline.textTransform).toBe('uppercase');
    expect(type.display.letterSpacing).toBeCloseTo(-0.34);
  });

  it('space, radius, size, shadows', () => {
    expect(space).toEqual({ 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32 });
    expect(radius).toEqual({ sm: 8, md: 12, lg: 16, xl: 28, pill: 999 });
    expect(size).toEqual({ tapMin: 48, buttonH: 52, chipH: 36, tabbarH: 72, traceBtn: 48, shutter: 76 });
    expect(shadows.light.card).toContain('rgba(42, 26, 16');
    expect(shadows.dark.sheet).toContain('rgba(0, 0, 0, 0.5)');
  });

  it('every font family is a file in assets/fonts, embedded by app.json, with its licence', () => {
    const files = new Set(fs.readdirSync(path.join(ROOT, 'assets/fonts')));
    const app = JSON.parse(fs.readFileSync(path.join(ROOT, 'app.json'), 'utf8'));
    const plugin = app.expo.plugins.find((p: unknown) => Array.isArray(p) && p[0] === 'expo-font');
    for (const fam of Object.values(FONT_FAMILY)) {
      expect(files.has(`${fam}.ttf`)).toBe(true);
      expect(plugin[1].fonts).toContain(`./assets/fonts/${fam}.ttf`);
      // The PostScript name inside the file is the family name React Native asks for (UTF-16BE in the name table).
      const bytes = fs.readFileSync(path.join(ROOT, 'assets/fonts', `${fam}.ttf`));
      expect(bytes.includes(Buffer.from(fam, 'utf16le').swap16())).toBe(true);
    }
    expect(files.has('Fraunces-OFL.txt') && files.has('Figtree-OFL.txt')).toBe(true);
  });
});
