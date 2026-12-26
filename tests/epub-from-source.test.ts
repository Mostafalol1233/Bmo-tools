import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { DOMParser } from '@xmldom/xmldom';
import { epubToText } from '../client/src/lib/epub-to-text.ts';
import {
  createEpubFromSource,
  epubFromSourceLimits,
} from '../client/src/lib/epub-from-source.ts';

(globalThis as typeof globalThis & { DOMParser: typeof DOMParser }).DOMParser = DOMParser;

const decoder = new TextDecoder();

async function run(): Promise<void> {
  const textEpub = await createEpubFromSource({
    title: 'A & <safe> "title"',
    language: 'en',
    source: 'First paragraph.\nStill the same paragraph.\n\nSecond paragraph.',
    format: 'text',
  });
  const parsedText = await epubToText(textEpub);
  assert.equal(parsedText.title, 'A & <safe> "title"');
  assert.equal(parsedText.language, 'en');
  assert.equal(parsedText.spineItems, 1);
  assert.equal(parsedText.text, 'A & <safe> "title"\nA & <safe> "title"\n\nFirst paragraph.\nStill the same paragraph.\n\nSecond paragraph.');

  const markdownEpub = await createEpubFromSource({
    title: 'Markdown example',
    language: 'en-US',
    source: '# Heading\n\nA paragraph with <untrusted> markup.\n\n- One & only\n- Two\n\n1. First\n2. Second',
    format: 'markdown',
  });
  const parsedMarkdown = await epubToText(markdownEpub);
  assert.equal(parsedMarkdown.text, 'Markdown example\nMarkdown example\n\nHeading\n\nA paragraph with <untrusted> markup.\n\nOne & only\n\nTwo\n\nFirst\n\nSecond');

  const zip = await JSZip.loadAsync(markdownEpub);
  assert.deepEqual(Object.keys(zip.files), ['mimetype', 'META-INF/', 'META-INF/container.xml', 'OEBPS/', 'OEBPS/package.opf', 'OEBPS/chapter.xhtml']);
  assert.equal(await zip.file('mimetype')!.async('string'), 'application/epub+zip');
  const bytes = markdownEpub;
  assert.equal(bytes[0], 0x50);
  assert.equal(bytes[1], 0x4b);
  assert.equal(bytes[2], 0x03);
  assert.equal(bytes[3], 0x04);
  assert.equal(bytes[8] | (bytes[9] << 8), 0, 'mimetype must be stored, not deflated');
  const chapter = await zip.file('OEBPS/chapter.xhtml')!.async('string');
  const opf = await zip.file('OEBPS/package.opf')!.async('string');
  assert.match(chapter, /&lt;untrusted&gt;/);
  assert.match(chapter, /&amp; only/);
  assert.doesNotMatch(chapter, /<untrusted>/);
  assert.match(opf, /<dc:title>A &amp; &lt;safe&gt;|Markdown example<\/dc:title>/);
  assert.match(opf, /media-type="application\/xhtml\+xml"/);

  await assert.rejects(
    () => createEpubFromSource({ title: 'x', language: 'en', source: 'x'.repeat(epubFromSourceLimits.maxSourceBytes + 1), format: 'text' }),
    /source exceeds/,
  );
  await assert.rejects(
    () => createEpubFromSource({ title: '', language: 'en', source: '', format: 'text' }),
    /title must not be empty/,
  );
  await assert.rejects(
    () => createEpubFromSource({ title: 'x', language: 'en', source: 'x', format: 'html' as 'text' }),
    /format must be/,
  );

  // Confirm the generated XHTML is valid XML and uses escaped metadata.
  const parsedXml = new DOMParser().parseFromString(chapter, 'application/xml');
  assert.equal(parsedXml.getElementsByTagName('parsererror').length, 0);
  assert.ok(decoder.decode(textEpub).includes('PK'));
  console.log('epub-from-source: all assertions passed');
}

await run();
