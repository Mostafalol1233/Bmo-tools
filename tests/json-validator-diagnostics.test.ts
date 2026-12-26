import assert from 'node:assert/strict';
import {
  jsonValidatorDiagnosticsLimits,
  validateJsonWithDiagnostics,
} from '../client/src/lib/json-validator-diagnostics.ts';

const valid = (input: string) => {
  const result = validateJsonWithDiagnostics(input);
  assert.equal(result.valid, true, JSON.stringify(result));
  return result;
};
const invalid = (input: unknown) => {
  const result = validateJsonWithDiagnostics(input);
  assert.equal(result.valid, false, JSON.stringify(result));
  return result;
};

valid('{"a":1,"a":2,"emoji":"😀","n":-0.00000000000000000001e+400}');
assert.equal(valid('{"a":1,"a":2}').duplicateKeys, 'allowed');
assert.equal(valid('{"n":90071992547409931234567890}').valid, true);

for (const input of ['', '   ', '{', '[1,]', '{"a":}', '{a:1}', '01', '1.', '1e', 'true false', 'nullx', '{"a":1 // comment\n}']) {
  const result = invalid(input);
  assert.equal(result.diagnostic.position.precision, 'exact');
}

let result = invalid('{"a": 1,\n "b": [true,]}');
assert.deepEqual(result.diagnostic.position, { offset: 21, line: 2, column: 13, precision: 'exact' });

result = invalid('{"a": 1,\r\n "b": @}');
assert.equal(result.diagnostic.position.line, 2);
assert.equal(result.diagnostic.position.column, 7);
assert.equal(result.diagnostic.position.precision, 'exact');

// Columns count UTF-16 code units: 😀 occupies two columns before the error.
result = invalid('{"😀": @}');
assert.equal(result.diagnostic.position.line, 1);
assert.equal(result.diagnostic.position.column, 8);
assert.equal(result.diagnostic.position.offset, 7);

result = invalid('{"x":"line\nbreak"}');
assert.equal(result.diagnostic.position.precision, 'exact');
assert.equal(result.diagnostic.code, 'syntax');

result = invalid('['.repeat(jsonValidatorDiagnosticsLimits.maxDepth + 1) + '0' + ']'.repeat(jsonValidatorDiagnosticsLimits.maxDepth + 1));
assert.equal(result.diagnostic.code, 'limit-depth');
assert.equal(result.diagnostic.position.precision, 'approximate');
assert.match(result.diagnostic.position.uncertainty ?? '', /precise|construct/i);

const tooManyValues = `[${Array.from({ length: jsonValidatorDiagnosticsLimits.maxValues + 1 }, () => '0').join(',')}]`;
result = invalid(tooManyValues);
assert.equal(result.diagnostic.code, 'limit-values');
assert.equal(result.diagnostic.position.precision, 'approximate');

result = invalid('x'.repeat(jsonValidatorDiagnosticsLimits.maxInputCharacters + 1));
assert.equal(result.diagnostic.code, 'limit-input');
assert.match(result.diagnostic.message, /Resource limit exceeded/);
assert.deepEqual(result.diagnostic.position, {
  offset: jsonValidatorDiagnosticsLimits.maxInputCharacters,
  line: 1,
  column: jsonValidatorDiagnosticsLimits.maxInputCharacters + 1,
  precision: 'approximate',
  uncertainty: 'The exact offending JSON construct may occur later in the truncated input.',
});

for (const input of [null, undefined, 1, {}, []]) {
  result = invalid(input);
  assert.equal(result.diagnostic.code, 'input');
  assert.deepEqual(result.diagnostic.position, { offset: 0, line: 1, column: 1, precision: 'exact' });
}

// Resource limits are distinct from malformed JSON, even when parsing stops
// before the complete input can be classified.
const depthLimit = invalid('['.repeat(jsonValidatorDiagnosticsLimits.maxDepth + 1) + '0' + ']'.repeat(jsonValidatorDiagnosticsLimits.maxDepth + 1));
assert.equal(depthLimit.diagnostic.code, 'limit-depth');
assert.match(depthLimit.diagnostic.message, /Resource limit exceeded/);
const valuesLimit = invalid(`[${Array.from({ length: jsonValidatorDiagnosticsLimits.maxValues + 1 }, () => '0').join(',')}]`);
assert.equal(valuesLimit.diagnostic.code, 'limit-values');
assert.match(valuesLimit.diagnostic.message, /Resource limit exceeded/);

// Cross-check representative accepted/rejected cases against JSON.parse, without
// using JSON.parse error text to calculate any diagnostic location.
for (const input of ['null', 'false', '"😀"', '[1,2,{"x":3}]', '{"a":1,"a":2}', '{"x":01}', '[1,]']) {
  const parses = (() => { try { JSON.parse(input); return true; } catch { return false; } })();
  assert.equal(validateJsonWithDiagnostics(input).valid, parses, input);
}

console.log('json-validator-diagnostics: all assertions passed');
