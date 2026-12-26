import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import { planPdfImageWatermark, runPdfTool } from '../client/src/lib/second-tools/pdf';

const centered = planPdfImageWatermark({ width: 600, height: 800 }, { width: 100, height: 50 }, 20, 'center');
assert.deepEqual(centered, { x: 240, y: 370, width: 120, height: 60 });
const corner = planPdfImageWatermark({ width: 600, height: 800 }, { width: 100, height: 50 }, 20, 'bottom-right');
assert.deepEqual(corner, { x: 456, y: 24, width: 120, height: 60 });
assert.throws(() => planPdfImageWatermark({ width: 600, height: 800 }, { width: 100, height: 50 }, 81, 'center'), /between 5% and 80%/);
assert.throws(() => planPdfImageWatermark({ width: 600, height: 800 }, { width: 20_001, height: 50 }, 20, 'center'), /side is limited/);
assert.throws(() => planPdfImageWatermark({ width: 600, height: 800 }, { width: 100, height: 50 }, 20, 'diagonal' as never), /valid watermark position/);

const makePdf = async () => {
  const document = await PDFDocument.create();
  document.addPage([600, 800]);
  document.addPage([800, 600]);
  return document.save();
};
const asFile = (bytes: Uint8Array, name: string, type: string) => Object.assign(new Blob([bytes], { type }), { name }) as File;
const sourcePdf = asFile(await makePdf(), 'source.pdf', 'application/pdf');
const transparentPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC', 'base64');
const logo = asFile(transparentPng, 'logo.png', 'image/png');
const progress: number[] = [];
const result = await runPdfTool({ op: 'pdfImageWatermark' } as never, [logo, sourcePdf], { opacity: '25', widthPct: '20', position: 'center' }, (value) => progress.push(value));

assert.ok(result);
assert.equal(result.files.length, 1);
assert.equal(result.files[0].name, 'source-image-watermarked.pdf');
assert.equal(result.files[0].type, 'application/pdf');
assert.match(result.summary, /2 PDF pages/);
assert.match(result.detail ?? '', /digital signatures/);
const output = await PDFDocument.load(await result.files[0].blob.arrayBuffer());
assert.equal(output.getPageCount(), 2);
assert.deepEqual(progress, [50, 100]);

await assert.rejects(() => runPdfTool({ op: 'pdfImageWatermark' } as never, [sourcePdf], {}), /exactly one PDF and one PNG or JPEG/);
await assert.rejects(() => runPdfTool({ op: 'pdfImageWatermark' } as never, [sourcePdf, asFile(new Uint8Array([1, 2, 3]), 'logo.png', 'image/png')], {}), /valid PNG image/);

console.log('PDF image watermark tests passed: geometry, image embedding, page coverage, output, progress and input validation.');
