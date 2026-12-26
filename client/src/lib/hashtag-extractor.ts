export interface HashtagExtractorOptions {
  /** Maximum UTF-16 code units accepted in the input. */
  maxInputCharacters?: number;
  /** Maximum number of returned occurrences. */
  maxResults?: number;
  /** Return each spelling once, preserving the first occurrence order. */
  unique?: boolean;
}

export interface HashtagExtractionResult {
  /** Hashtags including their leading #, in source order. */
  hashtags: string[];
  /** Number of syntactic hashtag occurrences before optional deduplication. */
  occurrenceCount: number;
}

export const hashtagExtractorLimits = {
  maxInputCharacters: 1_000_000,
  maxResults: 10_000,
} as const;

export type HashtagExtractorErrorCode =
  | 'invalid-input'
  | 'input-too-large'
  | 'too-many-results';

export class HashtagExtractorError extends Error {
  readonly code: HashtagExtractorErrorCode;

  constructor(code: HashtagExtractorErrorCode, message: string) {
    super(message);
    this.name = 'HashtagExtractorError';
    this.code = code;
  }
}

function fail(code: HashtagExtractorErrorCode, english: string, arabic: string): never {
  throw new HashtagExtractorError(code, `${english} — ${arabic}`);
}

function validatePositiveLimit(value: number, name: string, arabicName: string, maximum: number): void {
  if (!Number.isInteger(value) || value < 1 || value > maximum) {
    fail(
      'invalid-input',
      `${name} must be a positive integer no greater than ${maximum.toLocaleString()}`,
      `يجب أن يكون ${arabicName} عددًا صحيحًا موجبًا لا يتجاوز ${maximum.toLocaleString()}`,
    );
  }
}

/**
 * Extracts a deliberately small, Unicode-aware hashtag syntax.
 *
 * A hashtag starts with # and a Unicode letter or number, then may continue
 * with letters, combining marks, numbers, or connector punctuation (including
 * underscore). It must not be attached to a word, another #, or an identifier;
 * connector punctuation is part of that identifier boundary in either position.
 * Punctuation terminates it. This is a generic text utility, not a claim about
 * the exact hashtag grammar of Twitter/X, Instagram, TikTok, or any other
 * social network.
 *
 * Duplicate occurrences are retained by default. Set `unique: true` to keep
 * the first occurrence of each exact spelling. No case folding or locale
 * normalization is applied.
 */
export function extractHashtags(
  text: string,
  options: HashtagExtractorOptions = {},
): HashtagExtractionResult {
  if (typeof text !== 'string') {
    fail('invalid-input', 'Hashtag input must be a string', 'يجب أن يكون إدخال الوسوم نصًا');
  }

  const maxInputCharacters = options.maxInputCharacters ?? hashtagExtractorLimits.maxInputCharacters;
  const maxResults = options.maxResults ?? hashtagExtractorLimits.maxResults;
  validatePositiveLimit(maxInputCharacters, 'maxInputCharacters', 'maxInputCharacters', hashtagExtractorLimits.maxInputCharacters);
  validatePositiveLimit(maxResults, 'maxResults', 'maxResults', hashtagExtractorLimits.maxResults);
  if (typeof options.unique !== 'undefined' && typeof options.unique !== 'boolean') {
    fail('invalid-input', 'unique must be a boolean', 'يجب أن يكون unique قيمة منطقية');
  }
  if (text.length > maxInputCharacters) {
    fail(
      'input-too-large',
      `Hashtag input exceeds the ${maxInputCharacters.toLocaleString()} character limit`,
      `يتجاوز إدخال الوسوم حد ${maxInputCharacters.toLocaleString()} حرف`,
    );
  }

  // The lookbehind-free prefix keeps this compatible with browser targets
  // while making the boundary rule explicit. Unicode property escapes cover
  // Arabic and other scripts without maintaining a language-specific list.
  const candidatePattern = /(^|[^\p{L}\p{M}\p{N}\p{Pc}#])#([\p{L}\p{N}][\p{L}\p{M}\p{N}\p{Pc}]*)/gu;
  const hashtags: string[] = [];
  const seen = new Set<string>();
  let occurrenceCount = 0;
  let match: RegExpExecArray | null;

  while ((match = candidatePattern.exec(text)) !== null) {
    occurrenceCount += 1;
    const hashtag = `#${match[2]}`;
    if (options.unique === true) {
      if (seen.has(hashtag)) continue;
      seen.add(hashtag);
    }
    if (hashtags.length >= maxResults) {
      fail(
        'too-many-results',
        `Input contains more than ${maxResults.toLocaleString()} hashtag results`,
        `يحتوي الإدخال على أكثر من ${maxResults.toLocaleString()} نتيجة وسم`,
      );
    }
    hashtags.push(hashtag);
  }

  return { hashtags, occurrenceCount };
}
