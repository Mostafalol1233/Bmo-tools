import assert from 'node:assert/strict';
import { jsonMinifierLimits, minifyJson } from '../client/src/lib/json-minifier.ts';

// Formatting is removed only outside strings; key order, string content, and raw number lexemes remain unchanged.
assert.equal(
  minifyJson(' { "message" : " a  b \\n \\u0041 ", "n": -0.00000000000000000001e+10, "items" : [ true, null ] } '),
  '{"message":" a  b \\n \\u0041 ","n":-0.00000000000000000001e+10,"items":[true,null]}',
);
assert.equal(minifyJson('[ 90071992547409931234567890, 1e+400, -0 ]'), '[90071992547409931234567890,1e+400,-0]');
assert.equal(minifyJson('{"z":1,"a":2,"z":3}'), '{"z":1,"a":2,"z":3}');

// Duplicate keys are deliberately preserved in order; this utility does not apply last-key-wins semantics.
assert.equal(minifyJson('{ "a": 1, "a": 2 }'), '{"a":1,"a":2}');

// Escaped quotes, backslashes, Unicode escapes, and whitespace/control-like text inside strings are literal.
const strings = '{"x":"quote: \\\" and slash: \\\\ and unicode: \\uD83D\\uDE00 and spaces:  \\t "}';
assert.equal(minifyJson(`  ${strings}  `), strings);
assert.throws(() => minifyJson('{"x":"line\nbreak"}'), /Invalid JSON|غير صالح|control|تحكم/);
assert.throws(() => minifyJson('{"x":"\\u12G4"}'), /Unicode|Unicode/);

// Comments are not a JSON feature and are rejected, never stripped.
assert.throws(() => minifyJson('{"a":1 // comment\n}'), /Invalid JSON|غير صالح/);
assert.throws(() => minifyJson('/* comment */ {"a":1}'), /Invalid JSON|غير صالح/);

// Syntax validation covers malformed structures, numbers, strings, and trailing content.
for (const input of ['', '   ', '{', '[1,]', '{"a":}', '{a:1}', '01', '1.', '1e', 'true false', 'nullx']) {
  assert.throws(() => minifyJson(input), /JSON|غير صالح|Input|الإدخال/);
}

// Limits are deterministic and exposed for callers.
assert.throws(
  () => minifyJson(' '.repeat(jsonMinifierLimits.maxInputCharacters + 1)),
  /250,000|250000|محرف/,
);
const deep = '['.repeat(jsonMinifierLimits.maxDepth + 1) + '0' + ']'.repeat(jsonMinifierLimits.maxDepth + 1);
assert.throws(() => minifyJson(deep), /256|عمق/);
const tooManyValues = `[${Array.from({ length: jsonMinifierLimits.maxValues + 1 }, () => '0').join(',')}]`;
assert.throws(() => minifyJson(tooManyValues), /50,000|50000|قيمة/);

assert.throws(() => minifyJson(null as never), /string|نص/);
assert.throws(() => minifyJson({} as never), /string|نص/);

console.log('json-minifier: all assertions passed');
