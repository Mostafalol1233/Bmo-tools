import assert from 'node:assert/strict';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import {
  PDF_PAGE_TEXT_SEARCH_LIMITS,
  PdfPageTextSearchError,
  searchPdfPageText,
} from '../client/src/lib/pdf-page-text-search';

async function fixture(): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  for (const text of ['Alpha secret alpha (x+y)', 'Nothing relevant here', 'ALPHA on the third page']) {
    const page = pdf.addPage();
    page.drawText(text, { x: 40, y: 700, size: 14, font });
  }
  return pdf.save();
}

async function rejectsCode(action: () => Promise<unknown>, code: PdfPageTextSearchError['code']): Promise<void> {
  await assert.rejects(action, (error: unknown) => error instanceof PdfPageTextSearchError && error.code === code);
}

const pdf = await fixture();

{
  const report = await searchPdfPageText(pdf, { phrase: 'alpha', pages: '1-2' });
  assert.deepEqual(report.pagesSearched, [1, 2]);
  assert.equal(report.totalMatches, 2);
  assert.deepEqual(report.pages.map((page) => [page.page, page.count]), [[1, 2]]);
  assert.match(report.pages[0].snippets[0], /Alpha/);
}

{
  const report = await searchPdfPageText(pdf, { phrase: 'alpha', pages: [3], caseSensitive: true });
  assert.equal(report.totalMatches, 0, 'case-sensitive search must not match ALPHA');
  assert.deepEqual(report.pages, []);
}

{
  const report = await searchPdfPageText(pdf, { phrase: 'alpha', pages: '3', caseSensitive: false });
  assert.equal(report.totalMatches, 1);
  assert.equal(report.pages[0].page, 3);
}

{
  const report = await searchPdfPageText(pdf, { phrase: 'does-not-exist' });
  assert.equal(report.totalMatches, 0);
  assert.equal(report.pages.length, 0);
  assert.equal(report.pagesSearched.length, 3);
}

{
  const report = await searchPdfPageText(pdf, { phrase: '(x+y)' });
  assert.equal(report.totalMatches, 1, 'regex metacharacters must be interpreted literally');
  assert.match(report.pages[0].snippets[0], /\(x\+y\)/);
}

await rejectsCode(() => searchPdfPageText(pdf, { phrase: '' }), 'invalid-options');
await rejectsCode(() => searchPdfPageText(pdf, { phrase: 'alpha', pages: '0-2' }), 'invalid-pages');
await rejectsCode(() => searchPdfPageText(pdf, { phrase: 'alpha', pages: '1-' }), 'invalid-pages');
await rejectsCode(() => searchPdfPageText(pdf, { phrase: 'alpha', pages: [] }), 'invalid-pages');
await rejectsCode(() => searchPdfPageText(pdf, { phrase: 'alpha', pages: '1,'.repeat(5001) }), 'invalid-pages');
await rejectsCode(() => searchPdfPageText(new Uint8Array(), { phrase: 'alpha' }), 'invalid-input');
await rejectsCode(() => searchPdfPageText(new Uint8Array([1, 2, 3]), { phrase: 'alpha' }), 'invalid-pdf');
await rejectsCode(() => searchPdfPageText(pdf, { phrase: 'alpha', snippetCharacters: 1 }), 'invalid-options');
await rejectsCode(() => searchPdfPageText(pdf, { phrase: 'x'.repeat(PDF_PAGE_TEXT_SEARCH_LIMITS.maxSnippetCharacters + 1) }), 'invalid-options');
await rejectsCode(() => searchPdfPageText(new Uint8Array(PDF_PAGE_TEXT_SEARCH_LIMITS.maxInputBytes + 1), { phrase: 'alpha' }), 'input-too-large');

console.log('pdf-page-text-search: all assertions passed');
