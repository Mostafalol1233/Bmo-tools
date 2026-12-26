import assert from 'node:assert/strict';
import { PDFDocument, PDFName, PDFNumber } from 'pdf-lib';
import { runPdfTool } from '../client/src/lib/second-tools/pdf.ts';

const source = await PDFDocument.create();
const page = source.addPage([297.638, 420.945]);
page.setCropBox(50, 0, 297.638, 420.945);
page.node.set(PDFName.of('UserUnit'), PDFNumber.of(2));
const disjoint = source.addPage([100, 100]);
disjoint.setCropBox(200, 0, 100, 100);

const result = await runPdfTool(
  { op: 'pdfPageReport' } as any,
  [new File([await source.save({ useObjectStreams: false })], 'shifted-user-unit.pdf', { type: 'application/pdf' })],
  {},
);

if (!result) throw new Error('pdfPageReport returned no result');
const report = await result.files[0].blob.text();
assert.match(report, /UserUnit: 2/);
assert.match(report, /MediaBox: 0\.0,0\.0 297\.6 × 420\.9 user units/);
assert.match(report, /physical: 0\.000,0\.000 8\.268 × 11\.693 in/);
assert.match(report, /CropBox ∩ MediaBox: 50\.0,0\.0 247\.6 × 420\.9 user units/);
assert.match(report, /Displayed size after rotation: 247\.6 × 420\.9 user units \(6\.879 × 11\.693 in\)/);
assert.match(report, /paper: A4 \(physical points;/);
assert.match(report, /MediaBox: [^\n]* user units; physical: [^\n]* in/);
assert.match(report, /2\. Orientation: not applicable \(no displayable intersection\)/);
assert.match(report, /CropBox ∩ MediaBox: none — CropBox and MediaBox do not intersect \(zero displayable area\)/);
assert.match(report, /Displayed size after rotation: not applicable \(no intersection\)/);

console.log('pdf-page-report integration: UserUnit, shifted CropBox intersection, physical dimensions, and paper matching passed');
