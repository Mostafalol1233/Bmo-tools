import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { DOMParser } from '@xmldom/xmldom';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { runOfficeTool } from '../client/src/lib/second-tools/office.ts';
import { renderPdfPagesAsMarkdown, runPdfTool } from '../client/src/lib/second-tools/pdf.ts';
import { runSpreadsheetTool } from '../client/src/lib/second-tools/spreadsheets.ts';

(globalThis as typeof globalThis & { DOMParser: typeof DOMParser }).DOMParser = DOMParser;

function asFile(bytes: BlobPart, name: string, type: string): File {
  return Object.assign(new Blob([bytes], { type }), { name, lastModified: 0 }) as File;
}

const zip = new JSZip();
zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
zip.file('META-INF/container.xml', '<container xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OPS/book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
zip.file('OPS/chapter.xhtml', '<html xmlns="http://www.w3.org/1999/xhtml"><body><h1>Local EPUB</h1><p>Text follows the reading order.</p><script>doNotInclude()</script></body></html>');
zip.file('OPS/book.opf', '<package xmlns="http://www.idpf.org/2007/opf"><metadata><dc:title xmlns:dc="http://purl.org/dc/elements/1.1/">A Test Book</dc:title></metadata><manifest><item id="chapter" href="chapter.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="chapter"/></spine></package>');
const epubBytes = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
const epubResult = await runOfficeTool({ op: 'epubToText' } as any, [asFile(epubBytes, 'book.epub', 'application/epub+zip')], {});
assert.ok(epubResult);
assert.equal(epubResult.files[0].name, 'book.txt');
assert.equal(await epubResult.files[0].blob.text(), 'Local EPUB\n\nText follows the reading order.');
assert.match(epubResult.summary, /A Test Book/);
assert.match(epubResult.detail ?? '', /images.*layout/i);

const csvMarkdownResult = await runSpreadsheetTool({ op: 'delimitedToMarkdown' } as any, [asFile('Name,Notes\nAda,"Design | docs"\nEve,<script>alert(1)</script>', 'notes.csv', 'text/csv')], {});
assert.ok(csvMarkdownResult);
assert.equal(csvMarkdownResult.files[0].name, 'notes.md');
const csvMarkdown = await csvMarkdownResult.files[0].blob.text();
assert.match(csvMarkdown, /\| Design \\\| docs \|/);
assert.match(csvMarkdown, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
assert.doesNotMatch(csvMarkdown, /<script>/);
const tsvMarkdownResult = await runSpreadsheetTool({ op: 'delimitedToMarkdown' } as any, [asFile('Name\tNotes\nFile\tUses tabs', 'matrix.tsv', 'text/tab-separated-values')], {});
assert.ok(tsvMarkdownResult);
assert.equal(tsvMarkdownResult.files[0].name, 'matrix.md');
assert.match(await tsvMarkdownResult.files[0].blob.text(), /\| File \| Uses tabs \|/);

const markdownTable = '| Name | Note | Formula |\n| --- | --- | --- |\n| Ada | Design \\| docs | =2+2 |\n| Eve | &lt;script&gt; | +cmd |';
const markdownCsvResult = await runSpreadsheetTool({ op: 'markdownTableToCsv' } as any, [asFile(markdownTable, 'table.md', 'text/markdown')], {});
assert.ok(markdownCsvResult);
assert.equal(markdownCsvResult.files[0].name, 'table.csv');
const markdownCsv = await markdownCsvResult.files[0].blob.text();
assert.match(markdownCsv, /Name,Note,Formula/);
assert.match(markdownCsv, /Ada,Design \| docs,'=2\+2/);
assert.match(markdownCsv, /Eve,<script>,'\+cmd/);
const markdownTsvResult = await runSpreadsheetTool({ op: 'markdownTableToTsv' } as any, [asFile(markdownTable, 'table.md', 'text/markdown')], {});
assert.ok(markdownTsvResult);
assert.equal(markdownTsvResult.files[0].name, 'table.tsv');
const markdownTsv = await markdownTsvResult.files[0].blob.text();
assert.match(markdownTsv, /Name\tNote\tFormula/);
assert.match(markdownTsv, /Ada\tDesign \| docs\t'=2\+2/);
assert.match(markdownTsv, /Eve\t<script>\t'\+cmd/);

const pdf = await PDFDocument.create();
const font = await pdf.embedFont(StandardFonts.Helvetica);
pdf.addPage([300, 200]).drawText('Invoice AB-123', { x: 20, y: 100, font, size: 12 });
pdf.addPage([300, 200]).drawText('archive ab-123', { x: 20, y: 100, font, size: 12 });
pdf.addPage([300, 200]).drawText('Éclair case test', { x: 20, y: 100, font, size: 12 });
const pdfBytes = await pdf.save();
const pdfFile = asFile(pdfBytes, 'sample.pdf', 'application/pdf');
const searchResult = await runPdfTool({ op: 'pdfTextSearch' } as any, [pdfFile], { phrase: 'AB-123', pages: 'all', caseSensitive: 'yes' });
assert.ok(searchResult);
assert.equal(searchResult.files[0].name, 'sample-text-search.json');
const report = JSON.parse(await searchResult.files[0].blob.text());
assert.equal(report.totalMatches, 1);
assert.deepEqual(report.pagesSearched, [1, 2, 3]);
assert.equal(report.pages[0].page, 1);
assert.match(report.pages[0].snippets[0], /AB-123/);
assert.match(searchResult.detail ?? '', /OCR/i);
const unicodeResult = await runPdfTool({ op: 'pdfTextSearch' } as any, [pdfFile], { phrase: 'éCLAIR', pages: 'all', caseSensitive: 'no' });
assert.ok(unicodeResult);
const unicodeReport = JSON.parse(await unicodeResult.files[0].blob.text());
assert.equal(unicodeReport.totalMatches, 1, 'case-insensitive search should match accented Latin text');
assert.equal(unicodeReport.pages[0].page, 3);
assert.match(unicodeReport.pages[0].snippets[0], /Éclair/);
const markdown = renderPdfPagesAsMarkdown(['Invoice AB-123', 'Archive ab-123', 'Contains ``` a longer fence']);
assert.match(markdown, /## Page 1/);
assert.match(markdown, /Invoice AB-123/);
assert.match(markdown, /## Page 2/);
assert.match(markdown, /Archive ab-123/);
assert.match(markdown, /````text/);

console.log('Document dispatcher tests passed: EPUB spine text export, PDF phrase search and safe PDF page Markdown rendering.');
