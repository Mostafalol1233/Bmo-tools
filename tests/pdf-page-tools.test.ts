import assert from 'node:assert/strict';
import { inflateSync } from 'node:zlib';
import { PDFDocument } from 'pdf-lib';
import { PdfToolInputError, runPdfTool } from '../api/pdf-tools';

const source = await PDFDocument.create();
source.addPage([100, 100]);
source.addPage([200, 200]);
source.addPage([300, 300]);
const base64 = Buffer.from(await source.save({ useObjectStreams: false })).toString('base64');
const input = (values: Record<string, unknown> = {}) => ({ file_name: 'synthetic.pdf', file_base64: base64, ...values });

const duplicated = await runPdfTool('pdf-duplicate-pages', input({ copies: 2 })) as { files: Array<{ base64: string; name: string }> };
assert.equal(duplicated.files.length, 1);
assert.equal(duplicated.files[0].name, 'synthetic-duplicated.pdf');
const duplicatedPdf = await PDFDocument.load(Buffer.from(duplicated.files[0].base64, 'base64'));
assert.equal(duplicatedPdf.getPageCount(), 6, 'two copies of three pages should produce six pages');
assert.deepEqual(duplicatedPdf.getPages().map((page) => [page.getWidth(), page.getHeight()]), [
  [100, 100], [200, 200], [300, 300], [100, 100], [200, 200], [300, 300],
], 'duplicates must retain source order');

const bates = await runPdfTool('pdf-bates-numbering', input({ prefix: 'CASE-', start_at: 7, digits: 4, format: '{prefix}{number}', position: 'bottom-left' })) as { files: Array<{ base64: string; name: string }> };
assert.equal(bates.files[0].name, 'synthetic-bates-numbered.pdf');
const batesPdf = await PDFDocument.load(Buffer.from(bates.files[0].base64, 'base64'));
assert.equal(batesPdf.getPageCount(), 3, 'Bates numbering must preserve page count');
const batesBytes = Buffer.from(bates.files[0].base64, 'base64');
const streams = [...batesBytes.toString('latin1').matchAll(/stream\n([\s\S]*?)\nendstream/g)]
  .map((match) => Buffer.from(match[1], 'latin1'))
  .flatMap((stream) => { try { return [inflateSync(stream).toString('latin1')]; } catch { return []; } });
assert.match(streams.join('\n'), /<434153452D30303037>/, 'first Bates identifier should be written to the PDF');
assert.match(streams.join('\n'), /<434153452D30303039>/, 'last Bates identifier should be written to the PDF');

await assert.rejects(() => runPdfTool('pdf-duplicate-pages', input({ copies: 1 })), (error: unknown) => error instanceof PdfToolInputError && /positive integer|copies/.test((error as Error).message));
await assert.rejects(() => runPdfTool('pdf-duplicate-pages', input({ copies: 101 })), (error: unknown) => error instanceof PdfToolInputError && /no greater than 100/.test((error as Error).message));
await assert.rejects(() => runPdfTool('pdf-bates-numbering', input({ format: 'CASE-{number' })), (error: unknown) => error instanceof PdfToolInputError && /contain \{number\}/.test((error as Error).message));
await assert.rejects(() => runPdfTool('pdf-bates-numbering', input({ position: 'diagonal' })), (error: unknown) => error instanceof PdfToolInputError && /position is invalid/.test((error as Error).message));

console.log('PDF page tools tests passed: duplicate ordering, Bates numbering, and input errors.');
