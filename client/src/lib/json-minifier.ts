export const jsonMinifierLimits = {
  maxInputCharacters: 250_000,
  maxDepth: 256,
  maxValues: 50_000,
} as const;

type JsonMinifierErrorCode =
  | 'input'
  | 'syntax'
  | 'depth'
  | 'values'
  | 'output';

function error(code: JsonMinifierErrorCode, detail?: string): Error {
  const messages: Record<JsonMinifierErrorCode, string> = {
    input: 'Input must be a string and must not be empty / يجب أن يكون الإدخال نصًا وغير فارغ',
    syntax: `Invalid JSON${detail ? `: ${detail}` : ''} / JSON غير صالح${detail ? `: ${detail}` : ''}`,
    depth: `JSON nesting may not exceed ${jsonMinifierLimits.maxDepth} levels / يجب ألا يتجاوز عمق JSON ${jsonMinifierLimits.maxDepth} مستوى`,
    values: `JSON may not exceed ${jsonMinifierLimits.maxValues} values / يجب ألا يتجاوز JSON ${jsonMinifierLimits.maxValues} قيمة`,
    output: 'Minified output exceeds the input character limit / يتجاوز الناتج المصغّر حد محارف الإدخال',
  };
  return new Error(messages[code]);
}

function isWhitespace(character: string): boolean {
  return character === ' ' || character === '\t' || character === '\n' || character === '\r';
}

/**
 * Minifies strict JSON without parsing and re-serializing its values.
 *
 * Policy for duplicate object keys: duplicates are valid JSON syntax for this
 * utility, are preserved exactly, and remain in their original order. No
 * semantic last-key-wins interpretation is applied. JSON comments are not
 * accepted or removed; they cause an invalid-JSON error.
 */
export function minifyJson(source: string): string {
  if (typeof source !== 'string' || source.length === 0) throw error('input');
  if (source.length > jsonMinifierLimits.maxInputCharacters) {
    throw new Error(`JSON may not exceed ${jsonMinifierLimits.maxInputCharacters.toLocaleString('en-US')} characters / يجب ألا يتجاوز JSON ${jsonMinifierLimits.maxInputCharacters} محرف`);
  }

  let position = 0;
  let values = 0;

  const fail = (detail: string): never => { throw error('syntax', detail); };
  const skip = (): void => { while (position < source.length && isWhitespace(source[position])) position++;
  };
  const countValue = (depth: number): void => {
    if (depth > jsonMinifierLimits.maxDepth) throw error('depth');
    values++;
    if (values > jsonMinifierLimits.maxValues) throw error('values');
  };

  const readString = (): void => {
    const start = position++;
    while (position < source.length) {
      const character = source[position++];
      if (character === '"') {
        try { JSON.parse(source.slice(start, position)); } catch { fail('invalid string escape / تسلسل هروب نصي غير صالح'); }
        return;
      }
      if (character === '\\') {
        if (position >= source.length) fail('unterminated string / نص غير مغلق');
        const escaped = source[position++];
        if (escaped === 'u') {
          if (!/^[0-9a-fA-F]{4}$/.test(source.slice(position, position + 4))) {
            fail('invalid Unicode escape / هروب Unicode غير صالح');
          }
          position += 4;
        } else if (!'"\\/bfnrt'.includes(escaped)) {
          fail('invalid escape / تسلسل هروب غير صالح');
        }
      } else if (character < ' ') {
        fail('unescaped control character / محرف تحكم غير مهروب');
      }
    }
    fail('unterminated string / نص غير مغلق');
  };

  const readNumber = (): void => {
    const match = source.slice(position).match(/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/);
    if (!match) fail('invalid number / رقم غير صالح');
    position += match![0].length;
  };

  const parseValue = (depth: number): void => {
    skip();
    countValue(depth);
    const character = source[position];
    if (character === '"') { readString(); return; }
    if (character === '{') {
      position++; skip();
      if (source[position] === '}') { position++; return; }
      while (true) {
        skip();
        if (source[position] !== '"') fail('object keys must be strings / يجب أن تكون مفاتيح الكائن نصوصًا');
        readString(); skip();
        if (source[position++] !== ':') fail('expected colon / النقطتان مطلوبتان');
        parseValue(depth + 1); skip();
        if (source[position] === '}') { position++; return; }
        if (source[position++] !== ',') fail('expected comma / الفاصلة مطلوبة');
      }
    }
    if (character === '[') {
      position++; skip();
      if (source[position] === ']') { position++; return; }
      while (true) {
        parseValue(depth + 1); skip();
        if (source[position] === ']') { position++; return; }
        if (source[position++] !== ',') fail('expected comma / الفاصلة مطلوبة');
      }
    }
    if (source.startsWith('true', position)) { position += 4; return; }
    if (source.startsWith('false', position)) { position += 5; return; }
    if (source.startsWith('null', position)) { position += 4; return; }
    if (character === '-' || (character >= '0' && character <= '9')) { readNumber(); return; }
    fail('unexpected token / رمز غير متوقع');
  };

  parseValue(0);
  skip();
  if (position !== source.length) fail('trailing content / محتوى زائد بعد JSON');

  let output = '';
  let inString = false;
  let escaped = false;
  for (const character of source) {
    if (inString) {
      output += character;
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if (character === '"') inString = false;
    } else if (character === '"') {
      inString = true;
      output += character;
    } else if (!isWhitespace(character)) {
      output += character;
    }
  }
  if (output.length > jsonMinifierLimits.maxInputCharacters) throw error('output');
  return output;
}

export type { JsonMinifierErrorCode };
