import assert from 'node:assert/strict';
import * as XLSX from 'xlsx';
import { secondToolById } from '../client/src/lib/second-tool-catalog';
import { runSpreadsheetTool } from '../client/src/lib/second-tools/spreadsheets';
import { parseCsv } from '../client/src/lib/second-tools/common';

function namedBlob(data: BlobPart, name: string, type = 'application/octet-stream'): File {
  const blob = new Blob([data], { type });
  Object.defineProperty(blob, 'name', { value: name });
  return blob as File;
}
function workbookFile(name: string, sheets: Array<[string, unknown[][]]>): File {
  const workbook = XLSX.utils.book_new();
  for (const [sheetName, rows] of sheets) XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet(rows), sheetName);
  const bytes = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  return namedBlob(bytes, name, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
async function run(id: string, files: File[], values: Record<string, string> = {}) {
  const tool = secondToolById[id];
  assert.ok(tool, `Missing tool registration for ${id}`);
  const result = await runSpreadsheetTool(tool, files, values);
  assert.ok(result?.files.length, `No output was produced by ${id}`);
  return result;
}

const workbook = workbookFile('records.xlsx', [
  ['People', [['Name', 'Score', 'Formula'], ['Ada', 10, '=2+2'], ['Bob', 7, 'ok']]],
  ['Sales', [['ID', 'Amount'], [1, 3], [2, 4]]],
]);
const auditBook = XLSX.utils.book_new();
const auditSheet = XLSX.utils.aoa_to_sheet([['Name', 'Calc', 'Link'], ['Ada', 2, 'Example']]);
auditSheet.B2 = { t: 'n', v: 2, f: '1+1' };
auditSheet.C2 = { t: 's', v: 'Example', l: { Target: 'https://example.test', Tooltip: 'Example site' } };
XLSX.utils.book_append_sheet(auditBook, auditSheet, 'Audit');
const auditWorkbook = namedBlob(XLSX.write(auditBook, { bookType: 'xlsx', type: 'array' }), 'audit.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

const toolIds = [
  'xlsx-to-jsonl', 'xlsx-to-sql', 'xlsx-export-all-sheets-csv', 'xlsx-deduplicate-rows', 'jsonl-to-xlsx',
  'csv-to-jsonl', 'jsonl-to-csv', 'json-to-csv', 'csv-to-sql', 'csv-transpose',
  'xlsx-sheet-inventory', 'xlsx-formula-audit', 'xlsx-hyperlink-audit', 'csv-diff-by-key', 'csv-join-by-key',
];
for (const id of toolIds) {
  const tool = secondToolById[id];
  assert.ok(tool && tool.title.en && tool.title.ar && tool.description.en && tool.description.ar, `Incomplete bilingual metadata for ${id}`);
}

const inventory = parseCsv(await (await run('xlsx-sheet-inventory', [auditWorkbook])).files[0].blob.text());
assert.deepEqual(inventory[1], ['Audit', 'visible', 'A1:C2', '2', '3', '6', '1', '0']);
const formulaAudit = parseCsv(await (await run('xlsx-formula-audit', [auditWorkbook])).files[0].blob.text());
assert.deepEqual(formulaAudit[1], ['Audit', 'B2', "'=1+1", '2']);
const hyperlinkAudit = parseCsv(await (await run('xlsx-hyperlink-audit', [auditWorkbook])).files[0].blob.text());
assert.deepEqual(hyperlinkAudit[1], ['Audit', 'C2', 'Example', 'https://example.test', 'Example site']);

const beforeCsv = namedBlob('id,value\n1,old\n2,keep\n3,gone\n', 'before.csv', 'text/csv');
const afterCsv = namedBlob('id,value\n1,new\n2,keep\n4,added\n', 'after.csv', 'text/csv');
const diffRows = parseCsv(await (await run('csv-diff-by-key', [beforeCsv, afterCsv], { keyColumn: 'id' })).files[0].blob.text());
assert.deepEqual(diffRows.slice(1).map((row) => row.slice(0, 2)), [['changed', '1'], ['removed', '3'], ['added', '4']]);
assert.deepEqual(diffRows[1].slice(2, 3), ['value']);
await assert.rejects(() => run('csv-diff-by-key', [namedBlob('id,value\n1,a\n1,b', 'duplicates.csv'), afterCsv], { keyColumn: 'id' }), /duplicate key/);
const joinedRows = parseCsv(await (await run('csv-join-by-key', [
  namedBlob('id,name\n1,Ada\n2,Bob\n', 'left.csv'), namedBlob('uid,score\n1,100\n3,300\n', 'right.csv'),
], { leftKey: 'id', rightKey: 'uid', joinType: 'full' })).files[0].blob.text());
assert.deepEqual(joinedRows, [['key', 'left_name', 'right_score'], ['1', 'Ada', '100'], ['2', 'Bob', ''], ['3', '', '300']]);

const jsonl = await run('xlsx-to-jsonl', [workbook], { sheet: 'People' });
const records = (await jsonl.files[0].blob.text()).trim().split('\n').map((line) => JSON.parse(line));
assert.deepEqual(records, [
  { Name: 'Ada', Score: '10', Formula: '=2+2' },
  { Name: 'Bob', Score: '7', Formula: 'ok' },
]);

const duplicateHeaders = workbookFile('duplicate-headings.xlsx', [
  ['Sheet1', [['Name', 'Name', '', 'Name_2'], ['Ada', 'A.', 'x', 'last']]],
]);
const duplicateHeadingJsonl = await run('xlsx-to-jsonl', [duplicateHeaders], { sheet: 'Sheet1' });
assert.deepEqual(JSON.parse((await duplicateHeadingJsonl.files[0].blob.text()).trim()), {
  Name: 'Ada', Name_2: 'A.', column_3: 'x', Name_2_2: 'last',
});

const generatedSql = await run('xlsx-to-sql', [workbookFile('quotes.xlsx', [
  ['People', [['User name', 'Note', 'Blank'], ['Ada', "O'Neil", '']]],
])], { sheet: 'People', tableName: 'users' });
const sql = await generatedSql.files[0].blob.text();
assert.match(sql, /CREATE TABLE "users" \("User name" TEXT, "Note" TEXT, "Blank" TEXT\);/);
assert.match(sql, /VALUES \('Ada', 'O''Neil', NULL\);/);
await assert.rejects(() => run('xlsx-to-sql', [workbook], { sheet: 'People', tableName: 'users; DROP TABLE People' }), /Table name must start/);

const archiveResult = await run('xlsx-export-all-sheets-csv', [workbook]);
const JSZip = (await import('jszip')).default;
const archive = await JSZip.loadAsync(new Uint8Array(await archiveResult.files[0].blob.arrayBuffer()));
assert.deepEqual(Object.keys(archive.files).sort(), ['001-People.csv', '002-Sales.csv']);
const peopleCsv = await archive.file('001-People.csv')!.async('string');
assert.match(peopleCsv, /'=2\+2/);

const duplicatedWorkbook = workbookFile('duplicates.xlsx', [
  ['Data', [['id', 'value'], [1, 'a'], [1, 'a'], [1, 'A'], [2, 'b']]],
]);
const deduplicated = await run('xlsx-deduplicate-rows', [duplicatedWorkbook], { sheet: 'Data' });
const cleanBook = XLSX.read(new Uint8Array(await deduplicated.files[0].blob.arrayBuffer()), { type: 'array' });
const cleanRows = XLSX.utils.sheet_to_json(cleanBook.Sheets[cleanBook.SheetNames[0]], { header: 1, raw: true }) as unknown[][];
assert.deepEqual(cleanRows, [['id', 'value'], ['1', 'a'], ['1', 'A'], ['2', 'b']]);
assert.match(deduplicated.summary, /Removed 1 duplicate rows/);

const jsonlInput = namedBlob('{"name":"Ada","score":10,"formula":"=2+2","meta":{"active":true}}\n{"name":"Bob","active":true}\n', 'people.jsonl', 'application/x-ndjson');
const xlsx = await run('jsonl-to-xlsx', [jsonlInput]);
const parsedWorkbook = XLSX.read(new Uint8Array(await xlsx.files[0].blob.arrayBuffer()), { type: 'array' });
const parsedRows = XLSX.utils.sheet_to_json(parsedWorkbook.Sheets[parsedWorkbook.SheetNames[0]], { header: 1, raw: true, defval: '' }) as unknown[][];
assert.deepEqual(parsedRows[0], ['name', 'score', 'formula', 'meta', 'active']);
assert.deepEqual(parsedRows[1], ['Ada', 10, "'=2+2", '{"active":true}', '']);
assert.deepEqual(parsedRows[2], ['Bob', '', '', '', true]);
await assert.rejects(() => run('jsonl-to-xlsx', [namedBlob('{bad}\n', 'bad.jsonl')]), /line 1 is not valid JSON/);
await assert.rejects(() => run('jsonl-to-xlsx', [namedBlob('[1,2]\n', 'array.jsonl')]), /must contain a JSON object/);

const csvInput = namedBlob('Name,Name,,Name_2\nAda,A.,x,last\n', 'duplicate.csv', 'text/csv');
const csvJsonl = await run('csv-to-jsonl', [csvInput]);
assert.deepEqual(JSON.parse((await csvJsonl.files[0].blob.text()).trim()), {
  Name: 'Ada', Name_2: 'A.', column_3: 'x', Name_2_2: 'last',
});

const jsonlCsvInput = namedBlob(`{"name":"Ada","note":"O'Neil","formula":"=2+2","meta":{"active":true}}
{"name":"Bob","active":true}`, 'people.jsonl', 'application/x-ndjson');
const jsonlCsv = await run('jsonl-to-csv', [jsonlCsvInput]);
const jsonlCsvText = await jsonlCsv.files[0].blob.text();
assert.match(jsonlCsvText, /^name,note,formula,meta,active\r?\n/);
assert.match(jsonlCsvText, /'=2\+2/);
assert.match(jsonlCsvText, /\{\"\"active\"\":true\}/);
await assert.rejects(() => run('jsonl-to-csv', [namedBlob('{bad}\n', 'bad.jsonl')]), /line 1 is not valid JSON/);

const jsonArrayFile = namedBlob('[{"name":"Ada","formula":"=1+1"},{"name":"Bob","active":true}]', 'people.json', 'application/json');
const jsonCsv = await run('json-to-csv', [jsonArrayFile]);
const jsonCsvText = await jsonCsv.files[0].blob.text();
assert.match(jsonCsvText, /name,formula,active/);
assert.match(jsonCsvText, /'=1\+1/);
await assert.rejects(() => run('json-to-csv', [namedBlob('{"name":"Ada"}', 'object.json')]), /needs an array of objects/);

const csvSqlInput = namedBlob('User name,Note,Blank\nAda,O\'Neil,\n', 'people.csv', 'text/csv');
const csvSql = await run('csv-to-sql', [csvSqlInput], { tableName: 'users' });
const csvSqlText = await csvSql.files[0].blob.text();
assert.match(csvSqlText, /CREATE TABLE "users" \("User name" TEXT, "Note" TEXT, "Blank" TEXT\);/);
assert.match(csvSqlText, /VALUES \('Ada', 'O''Neil', NULL\);/);
await assert.rejects(() => run('csv-to-sql', [csvSqlInput], { tableName: 'users; DROP TABLE x' }), /Table name must start/);

const transposed = await run('csv-transpose', [namedBlob('a,b\n=1,2\nx,y\n', 'matrix.csv', 'text/csv')]);
assert.equal(await transposed.files[0].blob.text(), "a,'=1,x\r\nb,2,y");
await assert.rejects(() => run('csv-transpose', [namedBlob('', 'empty.csv')]), /non-empty CSV or TSV/);

const tooWideWorkbook = workbookFile('too-wide.xlsx', [
  ['Wide', [Array.from({ length: 513 }, (_, index) => `column_${index + 1}`)]],
]);
await assert.rejects(() => run('xlsx-deduplicate-rows', [tooWideWorkbook], { sheet: 'Wide' }), /supports up to 512 columns/);
await assert.rejects(() => run('xlsx-export-all-sheets-csv', [tooWideWorkbook]), /supports up to 512 columns/);

console.log('Spreadsheet regressions passed: workbook conversion, SQL quoting, multi-sheet ZIP, deduplication, CSV/JSON/JSONL conversion, transpose, formula safety, and input validation.');
