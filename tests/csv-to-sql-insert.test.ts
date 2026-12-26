import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  convertCsvToSqlInsert,
  csvToSqlInsertLimits,
  type CsvToSqlInsertOptions,
} from '../client/src/lib/csv-to-sql-insert.ts';

const options = (input: string, delimiter: CsvToSqlInsertOptions['delimiter'] = 'comma'): CsvToSqlInsertOptions => ({
  input,
  delimiter,
  tableName: 'people',
});

assert.equal(
  convertCsvToSqlInsert(options('name,city\nAlice,"Montréal"\nБоб,東京')),
  'INSERT INTO "people" ("name", "city") VALUES (\'Alice\', \'Montréal\');\nINSERT INTO "people" ("name", "city") VALUES (\'Боб\', \'東京\');',
);
assert.equal(convertCsvToSqlInsert(options('name,quote\nO\'Brien,"say ""hi"""')), 'INSERT INTO "people" ("name", "quote") VALUES (\'O\'\'Brien\', \'say "hi"\');');
assert.equal(convertCsvToSqlInsert({ ...options('a;b;c\n1;2;3'), delimiter: 'semicolon' }), 'INSERT INTO "people" ("a", "b", "c") VALUES (\'1\', \'2\', \'3\');');
assert.equal(convertCsvToSqlInsert({ ...options('a\tb\n1\t2'), delimiter: 'tab' }), 'INSERT INTO "people" ("a", "b") VALUES (\'1\', \'2\');');
assert.equal(convertCsvToSqlInsert({ ...options('a|b\n1|2'), delimiter: 'pipe' }), 'INSERT INTO "people" ("a", "b") VALUES (\'1\', \'2\');');
assert.equal(convertCsvToSqlInsert(options('a,b\n"line 1\nline 2",x')), 'INSERT INTO "people" ("a", "b") VALUES (\'line 1\nline 2\', \'x\');');
assert.equal(convertCsvToSqlInsert({ ...options('"weird""table","a""b"\n"=SUM(1,2)",\'+1'), tableName: 'weird"table' }), 'INSERT INTO "weird""table" ("weird""table", "a""b") VALUES (\'=SUM(1,2)\', \'\'\'+1\');');
assert.equal(convertCsvToSqlInsert({ ...options('a,b\n@cmd,-2'), tableName: 't' }), 'INSERT INTO "t" ("a", "b") VALUES (\'@cmd\', \'-2\');');

assert.equal(convertCsvToSqlInsert(options('')), '');
assert.equal(convertCsvToSqlInsert(options('only,headers')), '');
assert.equal(convertCsvToSqlInsert(options('a,b\n,')), 'INSERT INTO "people" ("a", "b") VALUES (\'\', \'\');');

for (const bad of [
  ['a,b\n1', /not rectangular/],
  ['a,b\n1,2,3', /not rectangular/],
  ['a,a\n1,2', /unique.*فريدة/],
  ['A,a\n1,2', /unique.*فريدة/],
  ['a,b\n1,2\0', /NUL.*محارف/],
  [',b\n1,2', /must not be empty.*فارغ/],
] as const) assert.throws(() => convertCsvToSqlInsert(options(bad[0])), bad[1]);
assert.doesNotThrow(() => convertCsvToSqlInsert(options('Ä,ä\n1,2')));
assert.throws(() => convertCsvToSqlInsert({ ...options('a\n1'), tableName: '' }), /must not be empty.*فارغ/);
assert.throws(() => convertCsvToSqlInsert({ ...options('a\n1'), tableName: 'x\0y' }), /NUL.*محارف/);
assert.throws(() => convertCsvToSqlInsert({ ...options('a\n1'), tableName: 'x'.repeat(csvToSqlInsertLimits.maxTableNameCharacters + 1) }), /maximum length.*الحد الأقصى/);
assert.throws(() => convertCsvToSqlInsert(options('a\n' + 'x'.repeat(csvToSqlInsertLimits.maxInputCharacters))), /maximum.*الحد الأقصى/);
assert.throws(() => convertCsvToSqlInsert(options(Array.from({ length: csvToSqlInsertLimits.maxRows + 2 }, (_, i) => `${i}`).join('\n'))), /too large.*الحدود/);
const boundaryInput = ['value', ...Array.from({ length: csvToSqlInsertLimits.maxRows }, (_, i) => String(i))].join('\n');
assert.equal(
  convertCsvToSqlInsert(options(boundaryInput)),
  Array.from({ length: csvToSqlInsertLimits.maxRows }, (_, i) => `INSERT INTO "people" ("value") VALUES (\'${i}\');`).join('\n'),
);
assert.throws(() => convertCsvToSqlInsert(options(Array.from({ length: csvToSqlInsertLimits.maxColumns + 1 }, () => 'x').join(','))), /too large.*الحدود/);

// Validate generated SQL and returned records using Python's built-in sqlite3 in memory only.
const sql = [
  'CREATE TABLE "people" ("name" TEXT, "notes" TEXT);',
  convertCsvToSqlInsert(options('name,notes\nO\'Brien,"line 1\nline 2"\nattacker,"x\'); DROP TABLE people; --"')),
].join('\n');
const python = `import json, sqlite3, sys\nconn = sqlite3.connect(':memory:')\nconn.executescript(sys.stdin.read())\nrows = conn.execute('SELECT name, notes FROM people ORDER BY rowid').fetchall()\nprint(json.dumps(rows, ensure_ascii=False))`;
const records = JSON.parse(execFileSync('python3', ['-c', python], { input: sql, encoding: 'utf8' }));
assert.deepEqual(records, [
  ["O'Brien", 'line 1\nline 2'],
  ['attacker', "x'); DROP TABLE people; --"],
]);

console.log('csv-to-sql-insert: all assertions passed');
