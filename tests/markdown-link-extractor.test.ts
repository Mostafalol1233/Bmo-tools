import assert from 'node:assert/strict';
import {
  extractMarkdownLinks,
  markdownLinkExtractorLimits,
  MarkdownLinkExtractorError,
} from '../client/src/lib/markdown-link-extractor.ts';

const source = [
  '# Links',
  'A [plain link](https://example.com/a_(b) "A title") and ![an image](<https://img.test/a b.png>).',
  '[Reference][docs] and [collapsed][] and [shortcut].',
  '',
  '[docs]: https://example.com/docs "Docs title"',
  '[collapsed]: https://example.com/collapsed',
  '[shortcut]: https://example.com/shortcut',
  '> A quoted [link](https://quoted.test).',
  '`[not a link](https://inline-code.test)`',
  '```md',
  '[not fenced](https://fenced.test)',
  '```',
].join('\n');

const result = extractMarkdownLinks(source);
assert.equal(result.links.length, 6);
assert.equal(result.referenceCount, 3);
assert.deepEqual(result.links.map(({ kind, isImage, url, text, title, referenceId }) => ({ kind, isImage, url, text, title, referenceId })), [
  { kind: 'inline', isImage: false, url: 'https://example.com/a_(b)', text: 'plain link', title: 'A title', referenceId: undefined },
  { kind: 'inline', isImage: true, url: 'https://img.test/a b.png', text: 'an image', title: undefined, referenceId: undefined },
  { kind: 'reference', isImage: false, url: 'https://example.com/docs', text: 'Reference', title: 'Docs title', referenceId: 'docs' },
  { kind: 'reference', isImage: false, url: 'https://example.com/collapsed', text: 'collapsed', title: undefined, referenceId: 'collapsed' },
  { kind: 'reference', isImage: false, url: 'https://example.com/shortcut', text: 'shortcut', title: undefined, referenceId: 'shortcut' },
  { kind: 'inline', isImage: false, url: 'https://quoted.test', text: 'link', title: undefined, referenceId: undefined },
]);
assert.equal(result.links[0].line, 2);
assert.equal(result.links[5].line, 8);

// Duplicate occurrences remain occurrences; the extractor does not silently deduplicate data.
const duplicate = extractMarkdownLinks('[same](https://example.test) [same](https://example.test) ![same](https://example.test)');
assert.equal(duplicate.links.length, 3);
assert.equal(duplicate.links[2].isImage, true);

// Escaped brackets/parentheses are syntax, not delimiters; nested destination parentheses are retained.
const escaped = extractMarkdownLinks(String.raw`[A \[label\]](https://example.test/a\(b\)?x=1)`);
assert.equal(escaped.links[0].text, 'A [label]');
assert.equal(escaped.links[0].url, 'https://example.test/a(b)?x=1');

// Malformed links and unknown references are ignored rather than guessed.
assert.deepEqual(extractMarkdownLinks('[broken](https://example.test [unknown][missing]').links, []);
assert.deepEqual(extractMarkdownLinks('[definition]: https://example.test\n[definition]').links, [
  { kind: 'reference', isImage: false, url: 'https://example.test', text: 'definition', referenceId: 'definition', line: 2 },
]);

// Limits and bilingual errors are part of the public contract.
assert.throws(
  () => extractMarkdownLinks('x'.repeat(markdownLinkExtractorLimits.maxInputCharacters + 1)),
  (error: unknown) => error instanceof MarkdownLinkExtractorError && error.code === 'input-too-large' && /limit|حد/.test(error.message),
);
assert.throws(
  () => extractMarkdownLinks('[a](https://a) [b](https://b)', { maxLinks: 1 }),
  (error: unknown) => error instanceof MarkdownLinkExtractorError && error.code === 'too-many-links' && /more than|أكثر/.test(error.message),
);
assert.throws(
  () => extractMarkdownLinks(null as unknown as string),
  (error: unknown) => error instanceof MarkdownLinkExtractorError && error.code === 'invalid-input' && /string|نصًا/.test(error.message),
);
assert.throws(
  () => extractMarkdownLinks('x', { maxLinks: 0 }),
  (error: unknown) => error instanceof MarkdownLinkExtractorError && /positive integer|صحيح موجب/.test(error.message),
);
assert.throws(
  () => extractMarkdownLinks('x', { maxInputCharacters: markdownLinkExtractorLimits.maxInputCharacters + 1 }),
  (error: unknown) => error instanceof MarkdownLinkExtractorError && error.code === 'invalid-input' && /default maximum|الحد الافتراضي/.test(error.message),
);
assert.throws(
  () => extractMarkdownLinks('x', { maxLinks: markdownLinkExtractorLimits.maxLinks + 1 }),
  (error: unknown) => error instanceof MarkdownLinkExtractorError && error.code === 'invalid-input' && /default maximum|الحد الافتراضي/.test(error.message),
);

// A definition must consume the whole definition after its destination/title.
assert.deepEqual(extractMarkdownLinks('[bad]: https://example.test extra\n[bad]').links, []);

// Unclosed labels and unmatched inline-code runs are bounded instead of rescanned quadratically.
const hostileLabels = '['.repeat(2_000) + 'x';
assert.throws(
  () => extractMarkdownLinks(hostileLabels, { maxInputCharacters: hostileLabels.length }),
  (error: unknown) => error instanceof MarkdownLinkExtractorError && error.code === 'work-limit-exceeded' && /work-unit|العمل/.test(error.message),
);
const hostileBackticks = '`'.repeat(2_000) + '[ignored](https://example.test)';
assert.deepEqual(extractMarkdownLinks(hostileBackticks, { maxInputCharacters: hostileBackticks.length }).links, []);

// A multiline link must not shift the reported line of the following link.
const multiline = extractMarkdownLinks('[one\nlabel](https://example.test)\n[two](https://two.test)');
assert.deepEqual(multiline.links.map(link => link.line), [1, 3]);

// Repeated references cannot multiply a long destination into unbounded output.
const longReference = `[r]: https://example.test/${'x'.repeat(50_000)}\n${'[r] '.repeat(100)}`;
assert.throws(() => extractMarkdownLinks(longReference), (error: unknown) => error instanceof MarkdownLinkExtractorError && error.code === 'output-too-large');

console.log('markdown-link-extractor: all assertions passed');
