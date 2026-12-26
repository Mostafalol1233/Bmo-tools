/**
 * The deliberately small, documented set of parameters removed by this tool.
 *
 * `utm_*` covers the standard UTM campaign family; `fbclid` and `gclid` are
 * click identifiers commonly appended by Meta and Google respectively. This
 * is intentionally not a general-purpose "remove every unknown parameter"
 * list: deleting a non-listed parameter could change application behaviour.
 */
export const urlCleanerTrackingParameters = Object.freeze([
  'utm_*',
  'fbclid',
  'gclid',
] as const);

export const urlCleanerLimits = Object.freeze({
  /** Maximum complete URL length accepted, in UTF-16 code units. */
  maxInputCharacters: 8_192,
  /** Maximum number of ampersand-delimited query fields. */
  maxQueryParameters: 512,
  /** Maximum length of one raw query field. */
  maxParameterCharacters: 2_048,
} as const);

export type UrlCleanerErrorCode =
  | 'invalid-input'
  | 'input-too-large'
  | 'invalid-url'
  | 'unsupported-protocol'
  | 'credentials-not-allowed'
  | 'query-too-large';

export class UrlCleanerError extends Error {
  readonly code: UrlCleanerErrorCode;

  constructor(code: UrlCleanerErrorCode, message: string) {
    super(message);
    this.name = 'UrlCleanerError';
    this.code = code;
  }
}

function fail(code: UrlCleanerErrorCode, message: string): never {
  const arabic: Record<UrlCleanerErrorCode, string> = {
    'invalid-input': 'أدخل رابطًا غير فارغ',
    'input-too-large': 'يتجاوز الرابط الحد الأقصى للطول',
    'invalid-url': 'الرابط غير صالح أو يحتوي ترميزًا غير صالح',
    'unsupported-protocol': 'لا يُدعم إلا HTTP وHTTPS',
    'credentials-not-allowed': 'لا تُقبل الروابط التي تحتوي بيانات اعتماد',
    'query-too-large': 'تتجاوز معاملات الرابط الحدود المدعومة',
  };
  throw new UrlCleanerError(code, `${message} / ${arabic[code]}`);
}

function hasMalformedPercentEncoding(value: string): boolean {
  return /%(?![0-9a-fA-F]{2})/.test(value);
}

function isTrackingName(rawName: string): boolean {
  let name: string;
  try {
    // Query names use application/x-www-form-urlencoded conventions for `+`.
    name = decodeURIComponent(rawName.replace(/\+/g, ' ')).toLowerCase();
  } catch {
    fail('invalid-url', 'The URL contains malformed percent-encoding.');
  }

  return name === 'fbclid' || name === 'gclid' || name.startsWith('utm_');
}

/**
 * Remove only the listed tracking parameters from an absolute HTTP(S) URL.
 *
 * The function is pure and never performs I/O. It returns the original string
 * when no removable field is present. The raw path, retained query fields,
 * field order/duplicates, and fragment text are preserved; only the removed
 * fields and the query marker (when no fields remain) can change.
 */
export function cleanUrl(input: string): string {
  if (typeof input !== 'string' || input.length === 0) {
    fail('invalid-input', 'URL input must be a non-empty string.');
  }
  if (input.length > urlCleanerLimits.maxInputCharacters) {
    fail('input-too-large', `URL exceeds the ${urlCleanerLimits.maxInputCharacters}-character limit.`);
  }
  if (/\s|[\u0000-\u001f\u007f]/.test(input) || hasMalformedPercentEncoding(input)) {
    fail('invalid-url', 'URL contains whitespace, control characters, or malformed encoding.');
  }

  let parsed: URL;
  try {
    parsed = new URL(input);
  } catch {
    fail('invalid-url', 'URL must be a valid absolute HTTP(S) URL.');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    fail('unsupported-protocol', 'Only http:// and https:// URLs are supported.');
  }
  const authority = input.match(/^https?:\/\/([^/?#\\]+)/i)?.[1];
  if (!authority || input.includes('\\')) {
    fail('invalid-url', 'URL must use an unambiguous absolute HTTP(S) form.');
  }
  if (authority.includes('@') || parsed.username || parsed.password) {
    fail('credentials-not-allowed', 'URLs containing username or password are not accepted.');
  }

  const fragmentStart = input.indexOf('#');
  const queryStart = input.indexOf('?');
  if (queryStart < 0 || (fragmentStart >= 0 && queryStart > fragmentStart)) {
    return input;
  }

  const queryEnd = fragmentStart >= 0 ? fragmentStart : input.length;
  const rawQuery = input.slice(queryStart + 1, queryEnd);
  if (rawQuery.length === 0) return input;

  const fields = rawQuery.split('&');
  if (fields.length > urlCleanerLimits.maxQueryParameters || fields.some((field) => field.length > urlCleanerLimits.maxParameterCharacters)) {
    fail('query-too-large', 'URL query exceeds the supported parameter limits.');
  }

  const keptFields = fields.filter((field) => {
    const equals = field.indexOf('=');
    const rawName = equals < 0 ? field : field.slice(0, equals);
    return !isTrackingName(rawName);
  });

  if (keptFields.length === fields.length) return input;

  const beforeQuery = input.slice(0, queryStart);
  const fragment = fragmentStart >= 0 ? input.slice(fragmentStart) : '';
  return keptFields.length > 0
    ? `${beforeQuery}?${keptFields.join('&')}${fragment}`
    : `${beforeQuery}${fragment}`;
}
