import assert from 'node:assert/strict';
import {
  extractHashtags,
  hashtagExtractorLimits,
  HashtagExtractorError,
} from '../client/src/lib/hashtag-extractor.ts';

const mixed = extractHashtags('العنوان #مرحبا_بكم، ثم #東京 و #café و #123، لا # وحدها.');
assert.deepEqual(mixed.hashtags, ['#مرحبا_بكم', '#東京', '#café', '#123']);
assert.equal(mixed.occurrenceCount, 4);

// Punctuation ends a tag; a tag must not be embedded in an identifier or another #.
const boundaries = extractHashtags('x#no #yes! (#ok), ##no, foo_#no, #a-b #a.b #a/b #a😀b');
assert.deepEqual(boundaries.hashtags, ['#yes', '#ok', '#a', '#a', '#a', '#a']);
assert.equal(boundaries.occurrenceCount, 6);

// Every Unicode connector punctuation is identifier punctuation: it blocks a
// hashtag immediately after it, while punctuation such as a dash separates it.
const connectorBoundaries = extractHashtags('foo‿#no foo＿#no foo․#yes foo—#yes #first#second #first‿#second');
assert.deepEqual(connectorBoundaries.hashtags, ['#yes', '#yes', '#first', '#first‿']);
assert.equal(connectorBoundaries.occurrenceCount, 4);

// A run of hashes is not a separator; only a standalone hash after real
// punctuation can begin a new hashtag.
const adjacentHashes = extractHashtags('#one##two ###three #four!#five #six/#seven');
assert.deepEqual(adjacentHashes.hashtags, ['#one', '#four', '#five', '#six', '#seven']);
assert.equal(adjacentHashes.occurrenceCount, 5);

// Unicode letters, decimal numbers, combining marks, and connector punctuation work;
// emoji and punctuation do not become part of a hashtag.
assert.deepEqual(
  extractHashtags('#مَرْحَبًا #नमस्ते #добрый_день #a‿b #👩‍💻 #_bad #-bad').hashtags,
  ['#مَرْحَبًا', '#नमस्ते', '#добрый_день', '#a‿b'],
);

// Repeated occurrences are explicit: default preserves them, unique keeps first spelling.
const repeated = extractHashtags('#same #same #Same #same');
assert.deepEqual(repeated.hashtags, ['#same', '#same', '#Same', '#same']);
assert.equal(repeated.occurrenceCount, 4);
assert.deepEqual(extractHashtags('#same #same #Same #same', { unique: true }), {
  hashtags: ['#same', '#Same'],
  occurrenceCount: 4,
});

// Empty, whitespace-only, and a bare hash are safe no-ops.
assert.deepEqual(extractHashtags('').hashtags, []);
assert.deepEqual(extractHashtags('   # \n\t###').hashtags, []);

// Malformed types/options and input/result limits are part of the public contract.
assert.throws(
  () => extractHashtags(null as unknown as string),
  (error: unknown) => error instanceof HashtagExtractorError && error.code === 'invalid-input',
);
assert.throws(
  () => extractHashtags('x', { maxInputCharacters: 0 }),
  (error: unknown) => error instanceof HashtagExtractorError && error.code === 'invalid-input',
);
assert.throws(
  () => extractHashtags('x', { maxResults: hashtagExtractorLimits.maxResults + 1 }),
  (error: unknown) => error instanceof HashtagExtractorError && error.code === 'invalid-input',
);
assert.throws(
  () => extractHashtags('x'.repeat(11), { maxInputCharacters: 10 }),
  (error: unknown) => error instanceof HashtagExtractorError && error.code === 'input-too-large',
);
assert.throws(
  () => extractHashtags('#one #two', { maxResults: 1 }),
  (error: unknown) => error instanceof HashtagExtractorError && error.code === 'too-many-results',
);
assert.throws(
  () => extractHashtags('#one', { unique: 'yes' as unknown as boolean }),
  (error: unknown) => error instanceof HashtagExtractorError && error.code === 'invalid-input',
);

// A hostile long string is bounded by the input limit and does not require
// backtracking or an unbounded intermediate structure.
const hostile = '#safe ' + 'a'.repeat(2_000);
assert.deepEqual(extractHashtags(hostile, { maxInputCharacters: hostile.length }).hashtags, ['#safe']);
assert.throws(
  () => extractHashtags('#x '.repeat(3), { maxResults: 2 }),
  (error: unknown) => error instanceof HashtagExtractorError && error.code === 'too-many-results',
);

console.log('hashtag-extractor: all assertions passed');
