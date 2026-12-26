/**
 * Safe text ⇄ decimal ASCII conversion.
 *
 * ASCII is deliberately limited to code points 0..127. This module does not
 * silently transliterate Unicode, replace invalid characters, or interpret
 * UTF-8 bytes. Decimal code input may be separated by whitespace and/or
 * commas (for example, `72 101 108 108 111` or `72,101,108,108,111`).
 */

export const ASCII_MIN_CODE = 0;
export const ASCII_MAX_CODE = 127;

/** Hard limits that keep conversion work and allocations bounded. */
export const asciiCodeConverterLimits = Object.freeze({
  maxTextCharacters: 100_000,
  maxCodes: 100_000,
  maxCodeInputCharacters: 400_000,
});

/** Upper-case alias for callers that prefer constant-style naming. */
export const ASCII_CODE_CONVERTER_LIMITS = asciiCodeConverterLimits;

export class AsciiCodeConverterError extends Error {
  readonly code:
    | 'invalid-input-type'
    | 'input-too-large'
    | 'invalid-ascii-character'
    | 'invalid-code-list'
    | 'invalid-code'
    | 'code-out-of-range';

  constructor(
    code: AsciiCodeConverterError['code'],
    message: string,
  ) {
    super(message);
    this.name = 'AsciiCodeConverterError';
    this.code = code;
  }
}

function assertString(value: unknown, field: string): asserts value is string {
  if (typeof value !== 'string') {
    throw new AsciiCodeConverterError(
      'invalid-input-type',
      `${field} must be a string / يجب أن يكون ${field} نصًا`,
    );
  }
}

function assertCode(code: unknown, index: number): asserts code is number {
  if (typeof code !== 'number' || !Number.isInteger(code) || !Number.isSafeInteger(code)) {
    throw new AsciiCodeConverterError(
      'invalid-code',
      `ASCII code at index ${index} must be a safe integer / يجب أن يكون كود ASCII في الموضع ${index} عددًا صحيحًا آمنًا`,
    );
  }
  if (code < ASCII_MIN_CODE || code > ASCII_MAX_CODE) {
    throw new AsciiCodeConverterError(
      'code-out-of-range',
      `ASCII code at index ${index} must be between 0 and 127 / يجب أن يكون كود ASCII في الموضع ${index} بين 0 و127`,
    );
  }
}

/** Convert an ASCII-only JavaScript string to decimal character codes. */
export function textToAsciiCodes(text: string): number[] {
  assertString(text, 'text');
  if (text.length > asciiCodeConverterLimits.maxTextCharacters) {
    throw new AsciiCodeConverterError(
      'input-too-large',
      `Text exceeds the ${asciiCodeConverterLimits.maxTextCharacters.toLocaleString()} character limit / تجاوز النص حد ${asciiCodeConverterLimits.maxTextCharacters.toLocaleString()} محرف`,
    );
  }

  const codes = new Array<number>(text.length);
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < ASCII_MIN_CODE || code > ASCII_MAX_CODE) {
      throw new AsciiCodeConverterError(
        'invalid-ascii-character',
        `Character at index ${index} is not ASCII (expected code 0..127) / المحرف في الموضع ${index} ليس ASCII (المتوقع 0..127)`,
      );
    }
    codes[index] = code;
  }
  return codes;
}

/**
 * Format ASCII codes as the conventional space-separated decimal list.
 * Empty input is valid and produces an empty string.
 */
export function asciiCodesToDecimal(codes: readonly number[]): string {
  if (!Array.isArray(codes)) {
    throw new AsciiCodeConverterError(
      'invalid-input-type',
      'codes must be an array / يجب أن تكون الأكواد مصفوفة',
    );
  }
  if (codes.length > asciiCodeConverterLimits.maxCodes) {
    throw new AsciiCodeConverterError(
      'input-too-large',
      `Code list exceeds the ${asciiCodeConverterLimits.maxCodes.toLocaleString()} code limit / تجاوزت قائمة الأكواد حد ${asciiCodeConverterLimits.maxCodes.toLocaleString()} كود`,
    );
  }
  codes.forEach((code, index) => assertCode(code, index));
  return codes.join(' ');
}

function parseDecimalCodes(input: string): number[] {
  assertString(input, 'code input');
  if (input.length > asciiCodeConverterLimits.maxCodeInputCharacters) {
    throw new AsciiCodeConverterError(
      'input-too-large',
      `Code input exceeds the ${asciiCodeConverterLimits.maxCodeInputCharacters.toLocaleString()} character limit / تجاوز إدخال الأكواد حد ${asciiCodeConverterLimits.maxCodeInputCharacters.toLocaleString()} محرف`,
    );
  }
  const trimmed = input.trim();
  if (trimmed === '') return [];

  const commaParts = trimmed.split(',');
  if (commaParts.some((part) => part.trim() === '')) {
    throw new AsciiCodeConverterError(
      'invalid-code-list',
      'Code input contains an empty value / يحتوي إدخال الأكواد على قيمة فارغة',
    );
  }

  // Commas and whitespace are the only separators. Check comma-delimited
  // fields before splitting whitespace so `65, ,66` cannot hide an empty
  // value behind a run of separators.
  const tokens = commaParts.flatMap((part) => part.trim().split(/\s+/));
  if (tokens.length > asciiCodeConverterLimits.maxCodes) {
    throw new AsciiCodeConverterError(
      'invalid-code-list',
      'Code input contains too many or empty values / يحتوي إدخال الأكواد على قيم كثيرة جدًا أو فارغة',
    );
  }

  return tokens.map((token, index) => {
    if (!/^\d+$/.test(token)) {
      throw new AsciiCodeConverterError(
        'invalid-code',
        `Invalid decimal ASCII code at index ${index} / كود ASCII عشري غير صالح في الموضع ${index}`,
      );
    }
    const code = Number(token);
    if (!Number.isSafeInteger(code)) {
      throw new AsciiCodeConverterError(
        'invalid-code',
        `ASCII code at index ${index} is too large / كود ASCII في الموضع ${index} كبير جدًا`,
      );
    }
    assertCode(code, index);
    return code;
  });
}

/** Convert a space/comma-separated decimal ASCII list to text. */
export function decimalCodesToText(input: string): string {
  const codes = parseDecimalCodes(input);
  let result = '';
  // Chunking avoids a call-stack/argument-count failure near the documented limit.
  for (let index = 0; index < codes.length; index += 8_192) {
    result += String.fromCharCode(...codes.slice(index, index + 8_192));
  }
  return result;
}

/** Aliases matching the short form commonly used by UI integrations. */
export const textToAscii = textToAsciiCodes;
export const asciiToText = decimalCodesToText;
