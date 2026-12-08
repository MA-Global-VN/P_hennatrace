/**
 * perf2 (from A010): the backup file's byte work through the codec (native modules/hennatrace-crypto on the phone) —
 * known answers, the zip both ways with fflate. Whole-file round trips: service.test.ts.
 */
import { createCipheriv, createHash } from 'node:crypto';
import { crc32 as zlibCrc32, deflateRawSync } from 'node:zlib';

import { gcm } from '@noble/ciphers/aes.js';
import { hexToBytes } from '@noble/hashes/utils.js';
import { inflateSync, strFromU8, strToU8, unzipSync, zipSync } from 'fflate';

import { SELF_CHECK, crc32, jsCodec, makeCodec, nativeCodecMatches, resetCodec, type NativeCodec } from '../codec';
import { bytes } from '../testing/fakes';
import { nodeNativeCodec } from '../testing/nodeCodec';
import { entryBytes, entryText, readZip, writeZip } from '../zip';

afterEach(() => resetCodec());

describe('self-check answers', () => {
  it('match Node zlib / crypto and @noble', () => {
    const text = Buffer.from(SELF_CHECK.text, 'utf8');
    expect(text.length).toBe(SELF_CHECK.textSize);
    expect(zlibCrc32(text) >>> 0).toBe(SELF_CHECK.textCrc);
    expect(crc32(new Uint8Array(text))).toBe(SELF_CHECK.textCrc);
    expect(deflateRawSync(text, { level: 6 }).toString('hex')).toBe(SELF_CHECK.deflated);
    expect(strFromU8(inflateSync(hexToBytes(SELF_CHECK.deflated)))).toBe(SELF_CHECK.text);
    expect(createHash('sha256').update(text).digest('hex')).toBe(SELF_CHECK.textSha256);
    const g = SELF_CHECK.gcm;
    expect(Buffer.from(hexToBytes(g.aad)).toString()).toBe('terpbook-gcm-self-check');
    const c = createCipheriv('aes-256-gcm', hexToBytes(g.key), hexToBytes(g.nonce));
    c.setAAD(hexToBytes(g.aad));
    expect(Buffer.concat([c.update(hexToBytes(g.plain)), c.final(), c.getAuthTag()]).toString('hex')).toBe(g.sealed);
    expect(Buffer.from(gcm(hexToBytes(g.key), hexToBytes(g.nonce), hexToBytes(g.aad)).encrypt(hexToBytes(g.plain))).toString('hex')).toBe(g.sealed);
  });

  it('a correct native codec passes; a wrong, partial or throwing one fails and JS is used', async () => {
    expect(await nativeCodecMatches(nodeNativeCodec)).toBe(true);
    const wrongCrc: NativeCodec = { ...nodeNativeCodec, crc32: async () => 1 };
    const zlibHeader: NativeCodec = { ...nodeNativeCodec, deflateRaw: async (d) => new Uint8Array([0x78, 0x9c, ...deflateRawSync(d)]) };
    const openIgnoresTag: NativeCodec = { ...nodeNativeCodec, aesGcmOpen: async () => hexToBytes(SELF_CHECK.gcm.plain) };
    const oldBuild = { pbkdf2Sha256: async () => '' } as unknown as NativeCodec; // made before perf2
    for (const bad of [wrongCrc, zlibHeader, openIgnoresTag, oldBuild]) expect(await nativeCodecMatches(bad)).toBe(false);

    let calls = 0;
    const counting: NativeCodec = { ...wrongCrc, sha256Hex: async (d) => (calls++, nodeNativeCodec.sha256Hex(d)) };
    const c = makeCodec(counting);
    expect(await c.usesNative()).toBe(false);
    calls = 0;
    expect(await c.sha256Hex(bytes('abc'))).toBe(await jsCodec.sha256Hex(bytes('abc')));
    expect(calls).toBe(0); // the failed module is not used at all
  });

  it('a native call that throws later is redone in JS', async () => {
    let fail = false;
    const flaky: NativeCodec = {
      ...nodeNativeCodec,
      inflateRawText: async (d, n) => {
        if (fail) throw new Error('native broke');
        return nodeNativeCodec.inflateRawText(d, n);
      },
    };
    const c = makeCodec(flaky);
    expect(await c.usesNative()).toBe(true);
    fail = true;
    const packed = await c.deflateText('héllo', 6);
    expect(await c.inflateText(packed.data, packed.size)).toBe('héllo');
  });
});

describe('zip', () => {
  const entries = [
    { name: 'data.json', text: '{"jobs":[]}'.repeat(50), level: 6 },
    { name: 'files/results/r-1.jpg', bytes: bytes('JPEG stored'), level: 0 },
    { name: 'files/results/notes.txt', bytes: bytes('deflated '.repeat(30)), level: 6 },
    { name: 'files/results/Café-№1.pdf', bytes: bytes('%PDF utf-8 name'), level: 0 },
    { name: 'empty.json', text: '', level: 6 },
  ];

  it.each([
    ['JS', jsCodec],
    ['native', makeCodec(nodeNativeCodec)],
  ])('what it writes (%s codec) is read by fflate, as older app versions do', async (_, c) => {
    const zip = await writeZip(entries, c);
    const out = unzipSync(zip);
    expect(Object.keys(out)).toEqual(entries.map((e) => e.name));
    for (const e of entries) expect(Buffer.from(out[e.name]!).toString()).toBe(e.text ?? Buffer.from(e.bytes!).toString());
  });

  it('reads what fflate wrote (files made by older app versions), stored and deflated', async () => {
    const zip = zipSync({
      'data.json': [strToU8('{"a":"é"}'.repeat(40)), { level: 6 }],
      'files/results/X.pdf': [strToU8('%PDF'), { level: 0 }],
      'files/results/Café.pdf': [strToU8('%PDF 2'), { level: 0 }],
    });
    for (const c of [jsCodec, makeCodec(nodeNativeCodec)]) {
      const read = readZip(zip);
      expect([...read.keys()]).toEqual(['data.json', 'files/results/X.pdf', 'files/results/Café.pdf']);
      expect(await entryText(read.get('data.json')!, c)).toBe('{"a":"é"}'.repeat(40));
      expect(Buffer.from(await entryBytes(read.get('files/results/X.pdf')!, c)).toString()).toBe('%PDF');
    }
  });

  it('refuses what is not a zip', () => {
    expect(() => readZip(bytes('not a zip at all, just text'))).toThrow();
    expect(() => readZip(new Uint8Array(0))).toThrow();
  });
});
