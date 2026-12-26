import assert from 'node:assert/strict';
import { Document, Packer, Paragraph, Table, TableCell, TableRow } from 'docx';
import mammoth from 'mammoth';
import {
  MAX_OFFICE_INPUT_UTF16,
  cleanHtml,
  markdownToHtml,
  runOfficeTool,
  validateOfficeInput,
} from '../client/src/lib/second-tools/office.ts';

assert.equal(MAX_OFFICE_INPUT_UTF16, 50000);
assert.equal(validateOfficeInput('مرحبا', 'Markdown'), 'مرحبا');
assert.throws(() => validateOfficeInput('', 'HTML'), /must not be empty/);
assert.throws(() => validateOfficeInput(' '.repeat(MAX_OFFICE_INPUT_UTF16), 'HTML'), /must not be empty/);
assert.equal(validateOfficeInput('x'.repeat(MAX_OFFICE_INPUT_UTF16), 'HTML').length, MAX_OFFICE_INPUT_UTF16);
assert.throws(() => validateOfficeInput('x'.repeat(MAX_OFFICE_INPUT_UTF16 + 1), 'Markdown'), /50,000/);

const hostile = cleanHtml([
  '<p title="x" style="color:red" onclick="alert(1)">safe</p>',
  '<img src="https://attacker.invalid/x" onerror="alert(2)">image',
  '<iframe src="https://attacker.invalid/frame">frame payload</iframe>',
  '<link rel="stylesheet" href="https://attacker.invalid/x.css">link payload',
  '<style>body { background: url(https://attacker.invalid/x) }</style>',
  '<svg><script>alert(3)</script><text>svg payload</text></svg>',
  '<x-custom-element>custom payload</x-custom-element>',
  '<strong>kept</strong><br><hr>',
].join(''));
assert.equal(hostile, '<p>safe</p>imagelink payload<strong>kept</strong><br><hr>');
assert.doesNotMatch(hostile, /(?:\bsrc\b|\bhref\b|\bstyle\b|\bon[a-z]+\s*=|<\/?(?:script|iframe|svg|custom))/i);
assert.equal(cleanHtml('<script>only hostile content</script><img src="x">'), '');
assert.equal(cleanHtml('<p>A &amp; B &lt;tag&gt;</p>'), '<p>A &amp; B &lt;tag&gt;</p>');
assert.equal(cleanHtml(cleanHtml('<p>A &amp; B &lt;tag&gt;</p>')), '<p>A &amp; B &lt;tag&gt;</p>');
assert.equal(cleanHtml('<p>A & B</p>'), '<p>A &amp; B</p>');
assert.equal(cleanHtml('<p></p><p> </p><hr>'), '<p></p><p> </p><hr>');
assert.equal(cleanHtml('<p>caf&eacute; &copy; &amp; &lt;tag&gt;</p>'), '<p>caf&eacute; &copy; &amp; &lt;tag&gt;</p>');
assert.equal(cleanHtml('<div><span>safe</span></div>'), '<div><span>safe</span></div>');
assert.equal(cleanHtml('<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://bad.invalid"><title>ignored</title></head><body><p>body survives</p></body></html>'), '<p>body survives</p>');
assert.equal(cleanHtml('<table><thead><tr><th>Name</th></tr></thead><tbody><tr><td>A</td></tr></tbody><tfoot><tr><td>Total</td></tr></tfoot></table>'), '<table><thead><tr><th>Name</th></tr></thead><tbody><tr><td>A</td></tr></tbody><tfoot><tr><td>Total</td></tr></tfoot></table>');

const rendered = markdownToHtml('# عنوان\n\n- واحد\n- اثنان\n\n`<script>alert(1)</script>`');
assert.match(rendered, /<h1>عنوان<\/h1>/);
assert.match(rendered, /<ul>[\s\S]*<li>واحد<\/li>[\s\S]*<\/ul>/);
assert.match(rendered, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
assert.doesNotMatch(rendered, /<script/i);
assert.equal(markdownToHtml('x'.repeat(MAX_OFFICE_INPUT_UTF16 + 1)).length > MAX_OFFICE_INPUT_UTF16, true, 'markdownToHtml does not reject generated expansion; caller validates user input');
assert.match(markdownToHtml('[visible](https://attacker.invalid)'), /visible/);
assert.doesNotMatch(markdownToHtml('[visible](https://attacker.invalid)'), /attacker|href=/i);

const markdownEntity = markdownToHtml('A & B <tag>');
assert.match(markdownEntity, /A &amp; B &lt;tag&gt;/);
assert.equal(cleanHtml(markdownEntity), markdownEntity, 'Markdown output must not double-escape when sanitized');

// Exact safe fragments emitted by text→PDF and Mammoth before browser insertion.
const textPdfHtml = '<article><p>A &amp; B &lt;script&gt;</p></article>';
assert.equal(cleanHtml(cleanHtml(textPdfHtml)), '<p>A &amp; B &lt;script&gt;</p>');
const mammothHtml = '<table><tbody><tr><td>A &amp; B</td><td>&lt;tag&gt;</td></tr></tbody></table>';
assert.equal(cleanHtml(cleanHtml(mammothHtml)), mammothHtml);
assert.match(mammothHtml, /<table>[\s\S]*<td>A &amp; B<\/td>/);

const sourceDocx = await Packer.toBlob(new Document({ sections: [{ children: [new Table({ rows: [
  new TableRow({ children: [new TableCell({ children: [new Paragraph('Name')] }), new TableCell({ children: [new Paragraph('Value')] })] }),
  new TableRow({ children: [new TableCell({ children: [new Paragraph('A & B')] }), new TableCell({ children: [new Paragraph('<tag>')] })] }),
] })] }] }));
const docxHtmlResult = await mammoth.convertToHtml({ buffer: Buffer.from(await sourceDocx.arrayBuffer()) });
const docxHtml = cleanHtml(docxHtmlResult.value);
assert.match(docxHtml, /<table>[\s\S]*<td>[\s\S]*A &amp; B[\s\S]*<\/td>[\s\S]*<td>[\s\S]*&lt;tag&gt;[\s\S]*<\/td>/);

const textDocxResult = await runOfficeTool({ op: 'textToDocx' } as any, [], { text: 'A & B <tag>' });
assert.ok(textDocxResult);
assert.equal(textDocxResult.files[0].type, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');

console.log('office-pdf-regression: sanitizer, input bounds, and Markdown escaping passed');
