import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { DOMParser } from '@xmldom/xmldom';
import { epubToText, epubToTextLimits } from '../client/src/lib/epub-to-text.ts';

(globalThis as typeof globalThis & { DOMParser: typeof DOMParser }).DOMParser = DOMParser;

async function run(): Promise<void> {
async function fixture(options: { chapters?: string[]; opf?: string; container?: string; extra?: (zip: JSZip) => void } = {}) {
  const zip = new JSZip();
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
  zip.file('META-INF/container.xml', options.container ?? `<?xml version="1.0"?><container xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OPS/package.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`);
  const chapters = options.chapters ?? ['<html><body><h1>First</h1><p>Hello <strong>world</strong>.</p><script>evil()</script></body></html>', '<html><body><h2>Second</h2><p>Ordered.</p></body></html>'];
  chapters.forEach((chapter, index) => zip.file(`OPS/ch${index + 1}.xhtml`, chapter));
  zip.file('OPS/package.opf', options.opf ?? `<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0"><metadata><dc:title xmlns:dc="http://purl.org/dc/elements/1.1/">Example</dc:title><dc:language xmlns:dc="http://purl.org/dc/elements/1.1/">en</dc:language></metadata><manifest>${chapters.map((_, index) => `<item id="c${index + 1}" href="ch${index + 1}.xhtml" media-type="application/xhtml+xml"/>`).join('')}</manifest><spine>${chapters.map((_, index) => `<itemref idref="c${index + 1}"/>`).join('')}</spine></package>`);
  options.extra?.(zip);
  return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}

const valid = await fixture();
const parsed = await epubToText(valid);
assert.equal(parsed.title, 'Example');
assert.equal(parsed.language, 'en');
assert.equal(parsed.spineItems, 2);
assert.equal(parsed.text, 'First\n\nHello world.\n\nSecond\n\nOrdered.');
assert.ok(!parsed.text.includes('evil'));

const reordered = await fixture({ chapters: ['<html><body><p>A</p></body></html>', '<html><body><p>B</p></body></html>'], opf: `<?xml version="1.0"?><package><metadata/><manifest><item id="a" href="ch1.xhtml" media-type="application/xhtml+xml"/><item id="b" href="ch2.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="b"/><itemref idref="a"/></spine></package>` });
assert.equal((await epubToText(reordered)).text, 'B\n\nA');

await assert.rejects(() => epubToText(Uint8Array.from([1, 2, 3])), /unsupported|corrupt|ZIP/i);
const badContainer = await fixture({ container: '<container><rootfiles/></container>' });
await assert.rejects(() => epubToText(badContainer), /rootfile|missing/i);
const badStructure = await fixture({ opf: '<package><metadata/><manifest/></package>' });
await assert.rejects(() => epubToText(badStructure), /spine/i);
const unsafeHref = await fixture({ opf: `<?xml version="1.0"?><package><metadata/><manifest><item id="x" href="../escape.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="x"/></spine></package>` });
await assert.rejects(() => epubToText(unsafeHref), /unsafe|escapes|missing/i);
const unsupported = await fixture({ opf: `<?xml version="1.0"?><package><metadata/><manifest><item id="x" href="ch1.xhtml" media-type="application/pdf"/></manifest><spine><itemref idref="x"/></spine></package>` });
await assert.rejects(() => epubToText(unsupported), /unsupported|missing/i);

const tooManySpine = await fixture({ chapters: ['<html><body><p>x</p></body></html>'], opf: `<?xml version="1.0"?><package><metadata/><manifest><item id="x" href="ch1.xhtml" media-type="application/xhtml+xml"/></manifest><spine>${'<itemref idref="x"/>'.repeat(epubToTextLimits.maxSpineItems + 1)}</spine></package>` });
await assert.rejects(() => epubToText(tooManySpine), /spine|large/i);
const largeText = await fixture({ chapters: ['<html><body><p>' + 'x'.repeat(20_000) + '</p></body></html>'] });
await assert.rejects(() => epubToText(largeText, { limits: { maxTextBytes: 100 } }), /text|limit/i);
const expansion = await fixture({ extra: (zip) => zip.file('unreferenced.bin', 'x'.repeat(20_000)) });
await assert.rejects(() => epubToText(expansion, { limits: { maxUncompressedBytes: 100 } }), /expansion|limit/i);

console.log('epub-to-text: all assertions passed');
}

await run();
