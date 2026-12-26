import assert from 'node:assert/strict';
import { summarizePdfText } from '../client/src/lib/second-tools/pdf.ts';

const summary = summarizePdfText(['Hello, world!\nمرحبا بالعالم', 'One‑two 42…']);
assert.equal(summary.pages.length, 2);
assert.deepEqual(summary.pages.map(({ page, words, characters }) => ({ page, words, characters })), [
  { page: 1, words: 4, characters: 27 },
  { page: 2, words: 2, characters: 11 },
]);
assert.equal(summary.totalWords, 6);
assert.equal(summary.totalCharacters, 38);
assert.equal(summary.readingMinutes, 1);

const empty = summarizePdfText(['   ', '،،،', '']);
assert.equal(empty.totalWords, 0, 'punctuation and whitespace are not words');
assert.deepEqual(empty.pages.map((page) => page.characters), [0, 3, 0]);
assert.equal(empty.readingMinutes, 0);

const unicode = summarizePdfText(["foo-bar foo's كِتاب 123"]);
assert.equal(unicode.pages[0].page, 1);
assert.equal(unicode.totalWords, 4, 'hyphenated and apostrophe words count as one token');
assert.equal(summarizePdfText(['\u0650 \u0301 —']).totalWords, 0, 'standalone combining marks are not words');

const headers = summarizePdfText(['Before\n--- Page 20 ---\nAfter', 'Emoji 😀!']);
assert.equal(headers.pages.length, 2, 'PDF text resembling page markers cannot create fake pages');
assert.equal(headers.pages[0].words, 4);
assert.equal(headers.pages[1].characters, 8, 'counts Unicode code points, not UTF-16 units');

console.log('pdf-word-counter: all assertions passed');
