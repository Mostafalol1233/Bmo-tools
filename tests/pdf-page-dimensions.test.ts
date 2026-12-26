import assert from 'node:assert/strict';
import { PDFDocument, PDFName, PDFNumber, degrees } from 'pdf-lib';
import {
  reportPdfDocumentPageDimensions,
  reportPdfPageDimensions,
} from '../client/src/lib/pdf-page-dimensions.ts';

const pdf = await PDFDocument.create();
const a4 = pdf.addPage([595.276, 841.89]);
a4.setCropBox(18, 24, 559.276, 793.89);
a4.setRotation(degrees(90));
const square = pdf.addPage([500, 500]);
square.setRotation(degrees(180));
const custom = pdf.addPage([700, 1000]);
custom.setCropBox(0, 0, 650, 950);
custom.setRotation(degrees(270));

const a4Report = reportPdfPageDimensions(a4);
assert.deepEqual(a4Report.mediaBox, { x: 0, y: 0, width: 595.276, height: 841.89, area: 501156.91163999995 });
assert.deepEqual(a4Report.cropBox, { x: 18, y: 24, width: 559.276, height: 793.89, area: 444003.62363999995 });
assert.equal(a4Report.rotation, 90);
assert.equal(a4Report.displayedWidth, 793.89);
assert.equal(a4Report.displayedHeight, 559.276);
assert.equal(a4Report.displayOrientation, 'landscape');
assert.equal(a4Report.cropBoxDiffers, true);
assert.equal(a4Report.areaDifference > 0, true);
assert.match(a4Report.areaExplanation, /different areas/);
assert.deepEqual(a4Report.cropBoxIntersection, a4Report.cropBox);
assert.equal(a4Report.userUnit, 1);
assert.ok(Math.abs(a4Report.displayedWidthInches - 793.89 / 72) < 1e-12);
assert.ok(Math.abs(a4Report.displayedHeightInches - 559.276 / 72) < 1e-12);
assert.equal(a4Report.mediaBoxStandardSize?.name, 'A4');
assert.equal(a4Report.cropBoxStandardSize, null, 'a reduced CropBox is not an A4-sized area');

const squareReport = reportPdfPageDimensions(square);
assert.equal(squareReport.rotation, 180);
assert.equal(squareReport.displayOrientation, 'square');
assert.equal(squareReport.cropBoxDiffers, false);
assert.equal(squareReport.mediaBoxStandardSize, null);

const customReport = reportPdfPageDimensions(custom, { tolerancePoints: 0.25 });
assert.equal(customReport.rotation, 270);
assert.equal(customReport.displayedWidth, 950);
assert.equal(customReport.displayedHeight, 650);
assert.equal(customReport.displayOrientation, 'landscape');
assert.equal(customReport.mediaBoxStandardSize, null);
assert.equal(customReport.cropBoxStandardSize, null);

// CropBox can have the same area as MediaBox while being shifted beyond it.
const shifted = pdf.addPage([100, 100]);
shifted.setCropBox(50, 0, 100, 100);
const shiftedReport = reportPdfPageDimensions(shifted);
assert.equal(shiftedReport.areaDifference, 0);
assert.deepEqual(shiftedReport.cropBoxIntersection, { x: 50, y: 0, width: 50, height: 100, area: 5000 });
assert.equal(shiftedReport.displayedWidth, 50);
assert.equal(shiftedReport.displayedHeight, 100);
assert.match(shiftedReport.areaExplanation, /displayable intersection is 5000/);

// Use a saved and reloaded PDF to verify a real /UserUnit page entry.
const physicalA4 = pdf.addPage([297.638, 420.945]);
physicalA4.node.set(PDFName.of('UserUnit'), PDFNumber.of(2));
const reloaded = await PDFDocument.load(await pdf.save());
const physicalReport = reportPdfPageDimensions(reloaded.getPages()[4]);
assert.equal(physicalReport.userUnit, 2);
assert.equal(physicalReport.mediaBoxStandardSize?.name, 'A4');
assert.ok(Math.abs(physicalReport.physicalMediaBox.width - 297.638 / 36) < 1e-12);
assert.ok(Math.abs(physicalReport.physicalMediaBox.height - 420.945 / 36) < 1e-12);
assert.ok(Math.abs(physicalReport.displayedWidthInches - 297.638 / 36) < 1e-12);
assert.ok(Math.abs(physicalReport.displayedHeightInches - 420.945 / 36) < 1e-12);

// A small measurement error is accepted only within the documented tolerance.
const nearLetter = pdf.addPage([612.75, 791.5]);
assert.equal(reportPdfPageDimensions(nearLetter).mediaBoxStandardSize?.name, 'Letter');
assert.equal(reportPdfPageDimensions(nearLetter, { tolerancePoints: 0.5 }).mediaBoxStandardSize, null);

const reports = reportPdfDocumentPageDimensions(pdf);
assert.equal(reports.length, 6);
assert.deepEqual(reports.map((report) => report.rotation), [90, 180, 270, 0, 0, 0]);

assert.throws(
  () => reportPdfPageDimensions(a4, { tolerancePoints: -0.01 }),
  /non-negative/,
);
assert.throws(
  () => reportPdfPageDimensions(a4, { tolerancePoints: Number.NaN }),
  /finite/,
);

console.log('pdf-page-dimensions: all assertions passed');
