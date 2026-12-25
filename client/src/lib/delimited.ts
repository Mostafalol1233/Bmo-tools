export type DelimitedFormat = 'csv' | 'tsv';

export type ParseResult = {
  rows: string[][];
  delimiter: ',' | '\t';
};

/** RFC 4180-style parser with quoted delimiters, escaped quotes, CRLF/LF, Unicode and empty cells. */
export function parseDelimited(input: string, delimiter: ',' | '\t'): string[][] {
  const text = input.replace(/^\uFEFF/, '');
  if (text.length === 0) return [];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  let justClosedQuote = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') { cell += '"'; i += 1; }
        else { quoted = false; justClosedQuote = true; }
      } else cell += char;
      continue;
    }
    if (char === '"' && cell.length === 0) { quoted = true; justClosedQuote = false; continue; }
    if (char === delimiter) { row.push(cell); cell = ''; justClosedQuote = false; continue; }
    if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell); rows.push(row); row = []; cell = ''; justClosedQuote = false; continue;
    }
    if (justClosedQuote && /\s/.test(char)) continue;
    cell += char; justClosedQuote = false;
  }
  if (quoted) throw new Error('Unclosed quoted field.');
  if (cell.length > 0 || row.length > 0 || text.endsWith(delimiter)) { row.push(cell); rows.push(row); }
  return rows;
}

export function escapeDelimitedCell(value: string, delimiter: ',' | '\t', safeForSpreadsheets = true): string {
  let output = value.replace(/\r\n|\r|\n/g, '\n');
  if (safeForSpreadsheets && /^\s*[=+\-@]/u.test(output)) output = `'${output}`;
  if (output.includes('"') || output.includes(delimiter) || output.includes('\n')) return `"${output.replace(/"/g, '""')}"`;
  return output;
}

export function stringifyDelimited(rows: string[][], format: DelimitedFormat, safeForSpreadsheets = true): string {
  const delimiter = format === 'csv' ? ',' : '\t';
  return rows.map((row) => row.map((cell) => escapeDelimitedCell(cell, delimiter, safeForSpreadsheets)).join(delimiter)).join('\r\n') + (rows.length ? '\r\n' : '');
}

export function convertDelimited(input: string, from: DelimitedFormat, to: DelimitedFormat, safeForSpreadsheets = true): string {
  return stringifyDelimited(parseDelimited(input, from === 'csv' ? ',' : '\t'), to, safeForSpreadsheets);
}
