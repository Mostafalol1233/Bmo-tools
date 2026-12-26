import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import {
  formatSqlNumber,
  generateSqlInClause,
  sqlInClauseLimits,
  sqlInClauseWarning,
} from '../client/src/lib/sql-in-clause.ts';

assert.equal(
  generateSqlInClause(["O'Brien", 'plain', 'line\nnext']),
  "('O''Brien',\n'plain',\n'line\nnext')",
);
assert.equal(generateSqlInClause(['a'], { valueType: 'text' }), "('a')");
assert.equal(generateSqlInClause([0, -12.5, 1e6]), '(0,\n-12.5,\n1000000)');
assert.equal(generateSqlInClause([1e-7], { valueType: 'number' }), '(1e-7)');
assert.equal(formatSqlNumber(-0), '0');
assert.equal(sqlInClauseWarning.includes('parameterized queries'), true);
assert.equal(sqlInClauseWarning.includes('المعلّمة'), true);
assert.equal(sqlInClauseWarning.includes('SQLite'), true);
assert.equal(sqlInClauseWarning.includes('MySQL'), true);
assert.equal(sqlInClauseWarning.includes('backslash'), true);

for (const [values, pattern] of [
  [[], /must not be empty.*فارغة/],
  [['x', 1], /must be text.*نصًا/],
  [[1, 'x'], /must be a number.*رقمًا/],
  [['bad\0value'], /NUL.*NUL/],
  [['bad\ud800value'], /valid Unicode.*Unicode/],
  [['x'.repeat(sqlInClauseLimits.maxValueCharacters + 1)], /maximum length.*الحد الأقصى/],
  [[NaN], /finite number.*رقمًا منتهيًا/],
  [[Infinity], /finite number.*رقمًا منتهيًا/],
  [[Number.MAX_SAFE_INTEGER + 1], /safely representable.*بأمان/],
] as const) {
  assert.throws(() => generateSqlInClause(values as never), pattern);
}

assert.throws(
  () => generateSqlInClause(Array.from({ length: sqlInClauseLimits.maxValues + 1 }, (_, i) => String(i))),
  /maximum.*الحد الأقصى/,
);
assert.throws(
  () => generateSqlInClause(Array.from({ length: 101 }, () => 'x'.repeat(10_000))),
  /Input exceeds.*الحد الأقصى/,
);
assert.throws(
  () => generateSqlInClause(Array.from({ length: 100 }, () => "'".repeat(10_000))),
  /Output exceeds.*الحد الأقصى/,
);
assert.throws(() => generateSqlInClause([1], { valueType: 'invalid' as never }), /valueType.*text or number/);

// Backslashes, apostrophes, newlines, and non-BMP Unicode are literal data in SQLite.
const sqliteValues = ["C:\\tmp\\O'Brien", 'line\nnext', 'emoji 😀'] as const;
const sqliteClause = generateSqlInClause(sqliteValues);
const require = createRequire(import.meta.url);
const { DatabaseSync } = require('node:sqlite') as {
  DatabaseSync: new (filename: string) => {
    exec(sql: string): void;
    prepare(sql: string): { all(...parameters: unknown[]): Array<{ value: string }> };
    close(): void;
  };
};
const database = new DatabaseSync(':memory:');
try {
  database.exec('CREATE TABLE values_to_match (value TEXT NOT NULL)');
  const insert = database.prepare('INSERT INTO values_to_match (value) VALUES (?)');
  for (const value of sqliteValues) insert.all(value);
  const rows = database
    .prepare(`SELECT value FROM values_to_match WHERE value IN ${sqliteClause} ORDER BY rowid`)
    .all() as Array<{ value: string }>;
  assert.deepEqual(rows.map((row) => row.value), [...sqliteValues]);
} finally {
  database.close();
}

// Quotes remain inside one literal; a payload cannot close it by itself.
const malicious = generateSqlInClause(["'); DROP TABLE users; --"]);
assert.equal(malicious, "('''); DROP TABLE users; --')");
assert.equal(malicious.split('\n').length, 1);

console.log('sql-in-clause: all assertions passed');
