/**
 * SQLite-only IN-clause literal generator.
 *
 * This helper uses SQLite string-literal quoting (doubling `'`). It is not a
 * generic SQL formatter: in particular, do not use its output for MySQL or
 * another SQL dialect, whose backslash or string-literal settings may differ.
 * It is a formatting helper, not a security boundary; use parameterized queries
 * or prepared statements for untrusted or runtime input.
 */
export const sqlInClauseWarning =
  "This helper supports SQLite only. Its quote escaping is not guaranteed for MySQL or other SQL dialects/settings (especially backslash escapes). Generated literals are not a substitute for parameterized queries or prepared statements. / تدعم هذه الوحدة SQLite فقط؛ ولا يضمن تهريب الاقتباس سلامته في MySQL أو لهجات/إعدادات SQL الأخرى، خصوصًا مع تهريب الشرطة المائلة العكسية. القيم المولدة ليست بديلًا عن الاستعلامات المعلّمة أو العبارات المجهزة.";

export const sqlInClauseLimits = {
  maxValues: 10_000,
  maxValueCharacters: 10_000,
  maxInputCharacters: 1_000_000,
  maxOutputCharacters: 2_000_000,
} as const;

export type SqlInClauseValue = string | number;
export type SqlInClauseValueType = 'text' | 'number';

export interface SqlInClauseOptions {
  /** Explicit mode is recommended; omitted mode infers it from the first value. */
  valueType?: SqlInClauseValueType;
}

function fail(message: string): never {
  throw new Error(message);
}

function validateText(value: string, index: number): void {
  if (value.includes('\0')) {
    fail(`Value ${index + 1} must not contain NUL characters / يجب ألا تحتوي القيمة ${index + 1} على محارف NUL`);
  }
  // SQLite receives JavaScript strings as UTF-8; reject malformed UTF-16 rather
  // than silently changing an unpaired surrogate during conversion.
  for (let offset = 0; offset < value.length; offset += 1) {
    const code = value.charCodeAt(offset);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(offset + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        offset += 1;
        continue;
      }
      fail(`Value ${index + 1} must contain valid Unicode characters / يجب أن تحتوي القيمة ${index + 1} على محارف Unicode صحيحة`);
    }
    if (code >= 0xdc00 && code <= 0xdfff) {
      fail(`Value ${index + 1} must contain valid Unicode characters / يجب أن تحتوي القيمة ${index + 1} على محارف Unicode صحيحة`);
    }
  }
  if (value.length > sqlInClauseLimits.maxValueCharacters) {
    fail(`Value ${index + 1} exceeds the maximum length of ${sqlInClauseLimits.maxValueCharacters} characters / تتجاوز القيمة ${index + 1} الحد الأقصى البالغ ${sqlInClauseLimits.maxValueCharacters} محرفًا`);
  }
}

function quoteSqliteText(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

/** Formats only finite numbers, rejecting integers that JavaScript cannot represent safely. */
export function formatSqlNumber(value: number, index = 0): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    fail(`Value ${index + 1} must be a finite number / يجب أن تكون القيمة ${index + 1} رقمًا منتهيًا`);
  }
  if (Number.isInteger(value) && !Number.isSafeInteger(value)) {
    fail(`Value ${index + 1} is not safely representable / لا يمكن تمثيل القيمة ${index + 1} بأمان`);
  }
  // String(number) is deterministic and does not emit locale-specific commas.
  const formatted = String(value);
  if (!/^-?(?:\d+(?:\.\d+)?|\d+e[+-]?\d+)$/i.test(formatted)) {
    fail(`Value ${index + 1} has an unsupported numeric format / تنسيق القيمة الرقمية ${index + 1} غير مدعوم`);
  }
  return formatted;
}

function inferType(values: readonly SqlInClauseValue[]): SqlInClauseValueType {
  return typeof values[0] === 'number' ? 'number' : 'text';
}

/**
 * Produces a parenthesized SQLite literal list with one literal per line.
 * Empty lists are rejected because SQLite `IN ()` is invalid or inconsistent
 * with callers' expectations. This output is SQLite-specific; use bound
 * parameters instead of generating SQL for untrusted or runtime input.
 */
export function generateSqlInClause(
  values: readonly SqlInClauseValue[],
  options: SqlInClauseOptions = {},
): string {
  if (!Array.isArray(values)) fail('Values must be an array / يجب أن تكون القيم مصفوفة');
  if (values.length === 0) fail('Values must not be empty / يجب ألا تكون القيم فارغة');
  if (values.length > sqlInClauseLimits.maxValues) {
    fail(`Values exceed the maximum of ${sqlInClauseLimits.maxValues} items / تتجاوز القيم الحد الأقصى البالغ ${sqlInClauseLimits.maxValues} عنصرًا`);
  }

  const valueType = options.valueType ?? inferType(values);
  if (valueType !== 'text' && valueType !== 'number') {
    fail('valueType must be text or number / يجب أن يكون نوع القيمة text أو number');
  }

  // Validate and count raw input before constructing any escaped literals or
  // joining a potentially large output string.
  let inputCharacters = 0;
  for (const [index, value] of values.entries()) {
    if (valueType === 'text') {
      if (typeof value !== 'string') fail(`Value ${index + 1} must be text / يجب أن تكون القيمة ${index + 1} نصًا`);
      validateText(value, index);
    } else {
      if (typeof value !== 'number') fail(`Value ${index + 1} must be a number / يجب أن تكون القيمة ${index + 1} رقمًا`);
      formatSqlNumber(value, index);
    }
    inputCharacters += String(value).length;
    if (inputCharacters > sqlInClauseLimits.maxInputCharacters) {
      fail(`Input exceeds the maximum of ${sqlInClauseLimits.maxInputCharacters} characters / يتجاوز الإدخال الحد الأقصى البالغ ${sqlInClauseLimits.maxInputCharacters} محرف`);
    }
  }

  const literals = values.map((value, index) =>
    valueType === 'text' ? quoteSqliteText(value as string) : formatSqlNumber(value as number, index),
  );
  const output = `(${literals.join(',\n')})`;
  if (output.length > sqlInClauseLimits.maxOutputCharacters) {
    fail(`Output exceeds the maximum of ${sqlInClauseLimits.maxOutputCharacters} characters / يتجاوز الناتج الحد الأقصى البالغ ${sqlInClauseLimits.maxOutputCharacters} محرف`);
  }
  return output;
}

export const sqlInClause = generateSqlInClause;
