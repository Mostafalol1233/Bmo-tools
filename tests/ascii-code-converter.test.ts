import assert from 'node:assert/strict';
import {
  ASCII_CODE_CONVERTER_LIMITS,
  ASCII_MAX_CODE,
  ASCII_MIN_CODE,
  AsciiCodeConverterError,
  asciiCodesToDecimal,
  asciiToText,
  decimalCodesToText,
  textToAscii,
  textToAsciiCodes,
} from '../client/src/lib/ascii-code-converter.ts';

assert.deepEqual(textToAsciiCodes('Hello, ASCII!'), [72, 101, 108, 108, 111, 44, 32, 65, 83, 67, 73, 73, 33]);
assert.equal(asciiCodesToDecimal([72, 101, 108, 108, 111]), '72 101 108 108 111');
assert.equal(decimalCodesToText('72 101 108 108 111'), 'Hello');
assert.equal(decimalCodesToText('72, 101,108\n108\t111'), 'Hello');
assert.equal(decimalCodesToText(' 72 ,\n 101\t, 108 '), 'Hel');
assert.equal(asciiToText('0 9 10 13 32 127'), '\u0000\u0009\n\r \u007f');
assert.deepEqual(textToAscii(''), []);
assert.equal(asciiCodesToDecimal([]), '');
assert.equal(decimalCodesToText('   \n\t'), '');
assert.deepEqual(textToAsciiCodes(String.fromCharCode(ASCII_MIN_CODE, ASCII_MAX_CODE)), [0, 127]);

assert.throws(() => textToAsciiCodes('café'), (error: unknown) =>
  error instanceof AsciiCodeConverterError && error.code === 'invalid-ascii-character',
);
assert.throws(() => textToAsciiCodes('😀'), /ASCII|ليس/);
assert.throws(() => decimalCodesToText('128'), /between 0 and 127|بين 0 و127/);
assert.throws(() => decimalCodesToText('-1'), /Invalid decimal|غير صالح/);
assert.throws(() => decimalCodesToText('1.5'), /Invalid decimal|غير صالح/);
assert.throws(() => decimalCodesToText('1,,2'), /empty|فارغة/);
assert.throws(() => decimalCodesToText('65, ,66'), /empty|فارغة/);
assert.throws(() => decimalCodesToText('65,\n\t,66'), /empty|فارغة/);
assert.throws(() => decimalCodesToText(',1'), /empty|فارغة|Invalid/);
assert.throws(() => decimalCodesToText('1,'), /empty|فارغة|Invalid/);
assert.throws(() => asciiCodesToDecimal([65, 128]), /between 0 and 127|بين 0 و127/);
assert.throws(() => asciiCodesToDecimal([65, 1.2]), /safe integer|عددًا صحيحًا/);
assert.throws(() => textToAsciiCodes(null as never), /string|نصًا/);
assert.throws(() => decimalCodesToText({} as never), /string|نصًا/);
assert.throws(() => asciiCodesToDecimal({} as never), /array|مصفوفة/);

assert.throws(
  () => textToAsciiCodes('A'.repeat(ASCII_CODE_CONVERTER_LIMITS.maxTextCharacters + 1)),
  /100,000|100000|محرف/,
);
assert.throws(
  () => decimalCodesToText(Array.from({ length: ASCII_CODE_CONVERTER_LIMITS.maxCodes + 1 }, () => '0').join(',')),
  /100,000|100000|كود|too many/,
);
assert.throws(
  () => decimalCodesToText('9'.repeat(ASCII_CODE_CONVERTER_LIMITS.maxCodeInputCharacters + 1)),
  /400,000|400000|محرف/,
);

// Round-trip property for the complete permitted ASCII range.
const allAscii = String.fromCharCode(...Array.from({ length: ASCII_MAX_CODE + 1 }, (_, index) => index));
assert.equal(decimalCodesToText(asciiCodesToDecimal(textToAsciiCodes(allAscii))), allAscii);

console.log('ascii-code-converter: all assertions passed');
