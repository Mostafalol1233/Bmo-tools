/**
 * Resource limits are measured in JavaScript UTF-16 code units, as are offsets
 * and columns. This makes locations deterministic for astral characters too.
 */
export const jsonValidatorDiagnosticsLimits = {
  maxInputCharacters: 250_000,
  maxDepth: 256,
  maxValues: 50_000,
} as const;

export type JsonDiagnosticPrecision = 'exact' | 'approximate';

export type JsonDiagnostic = {
  code:
    | 'input'
    | 'limit-input'
    | 'limit-depth'
    | 'limit-values'
    | 'syntax';
  message: string;
  position: {
    offset: number;
    line: number;
    column: number;
    precision: JsonDiagnosticPrecision;
    /** Present only when a limit means the exact offending construct is unknowable. */
    uncertainty?: string;
  };
};

export type JsonValidationResult =
  | {
      valid: true;
      duplicateKeys: 'allowed';
    }
  | {
      valid: false;
      duplicateKeys: 'allowed';
      diagnostic: JsonDiagnostic;
    };

/**
 * Validate strict JSON without JSON.parse, numeric conversion, or message parsing.
 *
 * Duplicate object keys are allowed because the JSON grammar permits them. This
 * validator does not assign last-key-wins semantics and does not retain or
 * rewrite values. Comments, trailing commas, and non-JSON whitespace are errors.
 *
 * Lines and columns are 1-based; `offset` is 0-based. Both offset and column
 * count UTF-16 code units (not Unicode scalar values); CRLF is one line break
 * and the column after it is 1.
 * All syntax locations are exact. Limit locations are exact for the limit
 * boundary, but mark uncertainty when the eventual offending construct is not
 * knowable without continuing beyond the protected resource budget.
 */
export function validateJsonWithDiagnostics(sourceInput: unknown): JsonValidationResult {
  const duplicateKeys = 'allowed' as const;
  const source = typeof sourceInput === 'string' ? sourceInput : '';
  if (typeof sourceInput !== 'string' || sourceInput.length === 0) {
    return invalid('input', 'Input must be a non-empty string / يجب أن يكون الإدخال نصًا غير فارغ', 0);
  }
  if (source.length > jsonValidatorDiagnosticsLimits.maxInputCharacters) {
    const offset = jsonValidatorDiagnosticsLimits.maxInputCharacters;
    return invalid(
      'limit-input',
      `Resource limit exceeded: input exceeds ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString('en-US')} UTF-16 characters / تجاوز حد الموارد: يتجاوز الإدخال ${jsonValidatorDiagnosticsLimits.maxInputCharacters.toLocaleString('en-US')} وحدة UTF-16`,
      offset,
      'The exact offending JSON construct may occur later in the truncated input.',
    );
  }

  let index = 0;
  let values = 0;

  const fail = (code: JsonDiagnostic['code'], message: string, at = index, uncertainty?: string): never => {
    throw { code, message, at, uncertainty } satisfies ParseFailure;
  };
  const skipWhitespace = (): void => {
    while (index < source.length && isJsonWhitespace(source[index])) index++;
  };
  const countValue = (depth: number): void => {
    if (depth > jsonValidatorDiagnosticsLimits.maxDepth) {
      fail('limit-depth', `Resource limit exceeded: JSON nesting exceeds ${jsonValidatorDiagnosticsLimits.maxDepth} levels / تجاوز حد الموارد: يتجاوز تداخل JSON ${jsonValidatorDiagnosticsLimits.maxDepth} مستوى`, index,
        'The boundary is exact; the precise construct that would exceed the limit is not classified further.');
    }
    values++;
    if (values > jsonValidatorDiagnosticsLimits.maxValues) {
      fail('limit-values', `Resource limit exceeded: JSON exceeds ${jsonValidatorDiagnosticsLimits.maxValues.toLocaleString('en-US')} values / تجاوز حد الموارد: يتجاوز JSON ${jsonValidatorDiagnosticsLimits.maxValues.toLocaleString('en-US')} قيمة`, index,
        'The boundary is exact; no further parsing was performed under the resource budget.');
    }
  };

  const readString = (): void => {
    const start = index;
    index++; // opening quote
    while (index < source.length) {
      const character = source[index];
      if (character === '"') { index++; return; }
      if (character < ' ') fail('syntax', 'Unescaped control character in string / محرف تحكم غير مهروب داخل النص', index);
      if (character === '\\') {
        const escapeAt = index;
        index++;
        if (index >= source.length) fail('syntax', 'Unterminated string escape / تسلسل هروب غير مكتمل', escapeAt);
        const escaped = source[index++];
        if (escaped === 'u') {
          if (index + 4 > source.length || !/^[0-9a-fA-F]{4}$/.test(source.slice(index, index + 4))) {
            fail('syntax', 'Invalid Unicode escape / هروب Unicode غير صالح', index);
          }
          index += 4;
        } else if (!'"\\/bfnrt'.includes(escaped)) {
          fail('syntax', 'Invalid string escape / تسلسل هروب نصي غير صالح', index - 1);
        }
      } else index++;
    }
    fail('syntax', 'Unterminated string / نص غير مغلق', start);
  };

  const readNumber = (): void => {
    const start = index;
    if (source[index] === '-') index++;
    if (source[index] === '0') index++;
    else if (isDigitOneToNine(source[index])) {
      while (isDigit(source[index])) index++;
    } else fail('syntax', 'Invalid number / رقم غير صالح', start);
    if (source[index] === '.') {
      index++;
      if (!isDigit(source[index])) fail('syntax', 'Digits required after decimal point / أرقام مطلوبة بعد الفاصلة العشرية', index);
      while (isDigit(source[index])) index++;
    }
    if (source[index] === 'e' || source[index] === 'E') {
      index++;
      if (source[index] === '+' || source[index] === '-') index++;
      if (!isDigit(source[index])) fail('syntax', 'Digits required in exponent / أرقام مطلوبة في الأس', index);
      while (isDigit(source[index])) index++;
    }
  };

  const parseValue = (depth: number): void => {
    skipWhitespace();
    countValue(depth);
    const start = index;
    const character = source[index];
    if (character === '"') { readString(); return; }
    if (character === '{') {
      index++; skipWhitespace();
      if (source[index] === '}') { index++; return; }
      while (true) {
        skipWhitespace();
        if (source[index] !== '"') fail('syntax', 'Object keys must be strings / يجب أن تكون مفاتيح الكائن نصوصًا', index);
        readString(); skipWhitespace();
        if (source[index] !== ':') fail('syntax', 'Expected colon / النقطتان مطلوبتان', index);
        index++; parseValue(depth + 1); skipWhitespace();
        if (source[index] === '}') { index++; return; }
        if (source[index] !== ',') fail('syntax', 'Expected comma or closing brace / الفاصلة أو القوس المطلوب', index);
        index++;
      }
    }
    if (character === '[') {
      index++; skipWhitespace();
      if (source[index] === ']') { index++; return; }
      while (true) {
        parseValue(depth + 1); skipWhitespace();
        if (source[index] === ']') { index++; return; }
        if (source[index] !== ',') fail('syntax', 'Expected comma or closing bracket / الفاصلة أو القوس المطلوب', index);
        index++;
      }
    }
    if (source.startsWith('true', index)) { index += 4; return; }
    if (source.startsWith('false', index)) { index += 5; return; }
    if (source.startsWith('null', index)) { index += 4; return; }
    if (character === '-' || isDigit(character)) { readNumber(); return; }
    fail('syntax', 'Unexpected token / رمز غير متوقع', start);
  };

  try {
    parseValue(0);
    skipWhitespace();
    if (index !== source.length) fail('syntax', 'Trailing content after JSON value / محتوى زائد بعد قيمة JSON', index);
    return { valid: true, duplicateKeys };
  } catch (error) {
    const failure = error as ParseFailure;
    return invalid(failure.code, failure.message, failure.at, failure.uncertainty);
  }

  function invalid(code: JsonDiagnostic['code'], message: string, at: number, uncertainty?: string): JsonValidationResult {
    const position = locationAt(source, Math.max(0, Math.min(at, source.length)));
    return { valid: false, duplicateKeys, diagnostic: { code, message, position: { ...position, precision: uncertainty ? 'approximate' : 'exact', ...(uncertainty ? { uncertainty } : {}) } } };
  }
}

type ParseFailure = { code: JsonDiagnostic['code']; message: string; at: number; uncertainty?: string };

function isJsonWhitespace(character: string | undefined): boolean {
  return character === ' ' || character === '\t' || character === '\n' || character === '\r';
}
function isDigit(character: string | undefined): boolean { return character !== undefined && character >= '0' && character <= '9'; }
function isDigitOneToNine(character: string | undefined): boolean { return character !== undefined && character >= '1' && character <= '9'; }
function locationAt(source: string, offset: number): { offset: number; line: number; column: number } {
  let line = 1; let column = 1;
  for (let i = 0; i < offset; i++) {
    if (source[i] === '\r') { if (source[i + 1] === '\n') i++; line++; column = 1; }
    else if (source[i] === '\n') { line++; column = 1; }
    else column++;
  }
  return { offset, line, column };
}
