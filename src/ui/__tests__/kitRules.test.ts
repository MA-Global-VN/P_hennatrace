import fs from 'fs';
import path from 'path';

import { ICONS } from '../icons/paths';
import { TOUCH_MIN } from '../touch';

/** Source guards on the UI kit (rules that rendering in Jest can't see). */
const UI = path.resolve(__dirname, '..');
const ROOT = path.resolve(UI, '../..');
function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    if (d.name === '__tests__') return [];
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : /\.tsx?$/.test(d.name) ? [p] : [];
  });
}
const files = walk(UI).map((p) => ({ f: path.relative(UI, p).replace(/\\/g, '/'), src: fs.readFileSync(p, 'utf8') }));

describe('UI kit rules', () => {
  it('touch minimum is 48 dp and no pressable cheats with hitSlop (A008 B-75)', () => {
    expect(TOUCH_MIN).toBe(48);
    expect(files.filter(({ src }) => /hitSlop=/.test(src)).map(({ f }) => f)).toEqual([]);
  });

  it('never touches the database (screens pass data in)', () => {
    expect(files.filter(({ src }) => /from '@\/db|from '@\/services/.test(src)).map(({ f }) => f)).toEqual([]);
  });

  it('no hard-coded colours or font file names: everything from tokens (Crash.tsx must work without the theme)', () => {
    const hex = files.filter(({ f, src }) => f !== 'Crash.tsx' && /['"`]#[0-9a-fA-F]{3,8}['"`]|rgba?\(/.test(src)).map(({ f }) => f);
    expect(hex).toEqual([]);
    const fonts = files.filter(({ src }) => /['"](Fraunces|Figtree)-/.test(src)).map(({ f }) => f);
    expect(fonts).toEqual([]);
  });

  it('icon set = the 61 icons of the mockup bundle (HennaTrace.icons), same names', () => {
    const bundle = fs.readFileSync(path.join(ROOT, 'design/hennatrace-v1/components/bundle.js'), 'utf8');
    const block = /var ICONS = \{([\s\S]*?)\n\};/.exec(bundle)![1]!;
    const names = [...block.matchAll(/^\s*([a-zA-Z0-9]+):/gm)].map((m) => m[1]);
    expect(Object.keys(ICONS)).toEqual(names);
    expect(names).toHaveLength(61);
  });

  it('every pressable in the kit has an accessibility role', () => {
    const missing = files.filter(({ src }) => {
      const pressables = src.match(/<Pressable\b[^>]*?(?=\n\s*style=|>)/gs) ?? [];
      return src.includes('<Pressable') && !/accessibilityRole=|accessible=\{false\}/.test(src) && pressables.length > 0;
    });
    expect(missing.map(({ f }) => f)).toEqual([]);
  });
});
