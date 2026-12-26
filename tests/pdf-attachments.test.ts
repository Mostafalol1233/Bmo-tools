import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import * as PDFArrayModule from 'pdf-lib/cjs/core/objects/PDFArray';
import * as PDFDictModule from 'pdf-lib/cjs/core/objects/PDFDict';
import * as PDFNameModule from 'pdf-lib/cjs/core/objects/PDFName';
import * as PDFStringModule from 'pdf-lib/cjs/core/objects/PDFString';
import { extractPdfAttachments, PdfAttachmentError } from '../client/src/lib/pdf-attachments';

const unwrap = (module: any) => module?.default?.default ?? module?.default ?? module;
const PDFArray = unwrap(PDFArrayModule);
const PDFDict = unwrap(PDFDictModule);
const PDFName = unwrap(PDFNameModule);
const PDFString = unwrap(PDFStringModule);
const n = (value: string) => PDFName.of(value);

async function makePdf(entries: Array<{ name: string; bytes: Uint8Array }>, useKids = false, filter = true, decodeParms = false): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.addPage([10, 10]);
  const context = pdf.context;
  const leaves: ReturnType<typeof PDFDict.withContext>[] = [];
  for (const entry of entries) {
    const stream = filter ? context.flateStream(entry.bytes) : context.stream(entry.bytes);
    if (!filter) stream.dict.set(n('Filter'), n('ASCIIHexDecode'));
    if (decodeParms) stream.dict.set(n('DecodeParms'), PDFDict.withContext(context));
    const ef = PDFDict.withContext(context);
    ef.set(n('F'), context.register(stream));
    const spec = PDFDict.withContext(context);
    spec.set(n('EF'), context.register(ef));
    const leaf = PDFDict.withContext(context);
    const names = PDFArray.withContext(context);
    names.push(PDFString.of(entry.name));
    names.push(context.register(spec));
    leaf.set(n('Names'), names);
    leaves.push(leaf);
  }
  const embedded = PDFDict.withContext(context);
  if (useKids) {
    const kids = PDFArray.withContext(context);
    for (const leaf of leaves) kids.push(context.register(leaf));
    embedded.set(n('Kids'), kids);
  } else {
    const names = PDFArray.withContext(context);
    for (const leaf of leaves) {
      const leafNames = leaf.lookup(n('Names'), PDFArray);
      names.push(leafNames.get(0));
      names.push(leafNames.get(1));
    }
    embedded.set(n('Names'), names);
  }
  const rootNames = PDFDict.withContext(context);
  rootNames.set(n('EmbeddedFiles'), context.register(embedded));
  pdf.catalog.set(n('Names'), context.register(rootNames));
  return pdf.save({ useObjectStreams: false });
}

const bytes = (value: string) => new TextEncoder().encode(value);

async function runTests(): Promise<void> {
const pdf = await makePdf([
  { name: 'Safe.TXT', bytes: bytes('one') },
  { name: 'safe.txt', bytes: bytes('two') },
  { name: '../path', bytes: bytes('three') },
], true);
const extracted = await extractPdfAttachments(pdf);
assert.deepEqual(extracted.attachments.map((file) => file.name), ['Safe.TXT', 'safe-2.txt', '.._path']);
	assert.deepEqual(extracted.attachments.map((file) => new TextDecoder().decode(file.bytes)), ['one', 'two', 'three']);
	assert.equal(extracted.attachments.length, 3);

	const specialNames = await extractPdfAttachments(await makePdf([
	  { name: 'report:?.txt', bytes: bytes('windows') },
	  { name: 'CON.txt', bytes: bytes('reserved') },
	  { name: 'logical\u202Ecod.exe', bytes: bytes('bidi') },
	  { name: 'trailing.   ', bytes: bytes('trimmed') },
	  { name: '路径/' + '文'.repeat(100), bytes: bytes('unicode') },
	  { name: '路径/' + '文'.repeat(100), bytes: bytes('unicode duplicate') },
	]));
	const specialNamesList = specialNames.attachments.map((file) => file.name);
	assert.equal(specialNamesList[0], 'report__.txt');
	assert.equal(specialNamesList[1], '_CON.txt');
	assert.equal(specialNamesList[2], 'logical.cod.exe');
	assert.equal(specialNamesList[3], 'trailing');
	assert.equal(specialNamesList[2].includes('\u202e'), false);
	assert.equal(new TextEncoder().encode(specialNamesList[4]).length <= 255, true);
	assert.equal(new TextEncoder().encode(specialNamesList[5]).length <= 255, true);
	assert.equal(specialNamesList[5].endsWith('-2'), true);

await assert.rejects(
  async () => extractPdfAttachments(await makePdf([{ name: 'x.bin', bytes: bytes('payload') }]), { maxAttachments: 0 }),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'attachment-limit',
);
await assert.rejects(
  async () => extractPdfAttachments(await makePdf([{ name: 'x', bytes: bytes('payload') }]), { maxAttachmentBytes: 3 }),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'invalid-stream' || error instanceof PdfAttachmentError && error.code === 'attachment-too-large',
);
{
  const runtime = globalThis as typeof globalThis & { DecompressionStream?: typeof DecompressionStream };
  const original = runtime.DecompressionStream;
  runtime.DecompressionStream = undefined;
  try {
    await assert.rejects(
      async () => extractPdfAttachments(await makePdf([{ name: 'x', bytes: bytes('payload') }])),
      (error: unknown) => error instanceof PdfAttachmentError
        && error.code === 'unsupported-decompression'
        && error.message.includes('DecompressionStream'),
    );
  } finally {
    runtime.DecompressionStream = original;
  }
}
await assert.rejects(
  async () => extractPdfAttachments(await makePdf([{ name: 'a', bytes: bytes('123') }, { name: 'b', bytes: bytes('456') }]), { maxAttachmentBytes: 5, maxTotalBytes: 5 }),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'total-too-large',
);
await assert.rejects(
  async () => extractPdfAttachments(await makePdf([{ name: 'x', bytes: bytes('x') }], true), { maxTreeDepth: 0 }),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'tree-limit',
);
await assert.rejects(
  async () => extractPdfAttachments(await makePdf([{ name: 'x', bytes: bytes('x') }], false, false)),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'unsupported-filter',
);
await assert.rejects(
  async () => extractPdfAttachments(await makePdf([{ name: 'x', bytes: bytes('x') }], false, true, true)),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'unsupported-decode-parms',
);
await assert.rejects(
  async () => extractPdfAttachments(await makePdf([])),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'empty',
);
await assert.rejects(
  () => extractPdfAttachments(new TextEncoder().encode('%PDF-1.7\nnot a PDF')),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'invalid-pdf',
);
await assert.rejects(
  () => extractPdfAttachments(new Uint8Array()),
  (error: unknown) => error instanceof PdfAttachmentError && error.code === 'input-too-large',
);

// A highly-compressible stream is rejected by the streaming decoder before storing beyond the limit.
await assert.rejects(
  async () => extractPdfAttachments(await makePdf([{ name: 'bomb.bin', bytes: new Uint8Array(20_000) }]), { maxAttachmentBytes: 100 }),
  (error: unknown) => error instanceof PdfAttachmentError && (error.code === 'attachment-too-large' || error.code === 'invalid-stream'),
);

console.log('PDF attachment tests passed: real EmbeddedFiles Kids/Names, indirect refs, safe unique names, limits, filters, malformed/empty input, and bounded FlateDecode.');
}

await runTests();
