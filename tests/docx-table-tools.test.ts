import assert from 'node:assert/strict';
import { escapeDocxCsvCell, extractDocxTableMatrices } from '../client/src/lib/second-tools/office-archive-tools';

const xml = `<w:document><w:body><w:tbl>
<w:tr><w:tc><w:p><w:r><w:t>Name</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Value &amp; notes</w:t></w:r></w:p></w:tc></w:tr>
<w:tr><w:tc><w:p><w:r><w:t>Alpha, beta</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>=2+2</w:t></w:r></w:p><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Nested</w:t></w:r></w:p></w:tc></w:tr></w:tbl></w:tc></w:tr>
</w:tbl><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Second table</w:t></w:r></w:p></w:tc></w:tr></w:tbl></w:body></w:document>`;
assert.deepEqual(extractDocxTableMatrices(xml), [
  [['Name', 'Value & notes'], ['Alpha, beta', '=2+2']],
  [['Second table']],
]);
assert.equal(escapeDocxCsvCell('Alpha, beta'), '"Alpha, beta"');
assert.equal(escapeDocxCsvCell('He said "go"'), '"He said ""go"""');
assert.equal(escapeDocxCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
assert.equal(escapeDocxCsvCell(' ordinary text '), ' ordinary text ');
assert.deepEqual(extractDocxTableMatrices('<w:document><w:body/></w:document>'), []);
assert.throws(() => extractDocxTableMatrices('<w:tbl><w:tr><w:tc>'), /incomplete/);
console.log('docx-table-tools: passed matrix extraction, nested-table handling, entity decoding, and CSV escaping tests');
