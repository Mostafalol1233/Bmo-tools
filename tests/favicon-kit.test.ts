import assert from 'node:assert/strict';
import { buildFaviconSiteFiles, buildPngBackedIco } from '../client/src/lib/favicon-kit.ts';

function pngHeader(size: number): Uint8Array {
  const bytes = new Uint8Array(24);
  bytes.set([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82]);
  const view = new DataView(bytes.buffer);
  view.setUint32(16, size, false);
  view.setUint32(20, size, false);
  return bytes;
}

const png16 = pngHeader(16);
const png32 = pngHeader(32);
const ico = buildPngBackedIco([{ size: 16, bytes: png16 }, { size: 32, bytes: png32 }]);
const view = new DataView(ico.buffer, ico.byteOffset, ico.byteLength);
assert.equal(view.getUint16(0, true), 0);
assert.equal(view.getUint16(2, true), 1);
assert.equal(view.getUint16(4, true), 2);
assert.equal(ico[6], 16);
assert.equal(ico[7], 16);
assert.equal(view.getUint32(14, true), png16.length);
assert.equal(view.getUint32(18, true), 38, 'first image begins after the ICO header and two directory entries');
assert.deepEqual(ico.slice(38, 38 + png16.length), png16);
const secondEntry = 6 + 16;
const secondOffset = view.getUint32(secondEntry + 12, true);
assert.equal(secondOffset, 38 + png16.length);
assert.deepEqual(ico.slice(secondOffset, secondOffset + png32.length), png32);

assert.throws(() => buildPngBackedIco([{ size: 16, bytes: png16 }, { size: 16, bytes: png16 }]), /unique/);
assert.throws(() => buildPngBackedIco([{ size: 16, bytes: png32 }]), /dimensions/);
assert.throws(() => buildPngBackedIco([{ size: 16, bytes: new Uint8Array(24) }]), /PNG signature/);

const siteFiles = buildFaviconSiteFiles();
const manifest = JSON.parse(siteFiles.manifestJson) as { icons: Array<{ src: string; sizes: string }> };
assert.deepEqual(manifest.icons.map(({ sizes }) => sizes), ['192x192', '512x512']);
assert.ok(siteFiles.htmlSnippet.includes('rel="apple-touch-icon"'));
assert.ok(siteFiles.htmlSnippet.includes('href="/site.webmanifest"'));

console.log('favicon-kit: all assertions passed');
