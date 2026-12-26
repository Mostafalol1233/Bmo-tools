import assert from 'node:assert/strict';
import {
  cleanUrl,
  UrlCleanerError,
  urlCleanerLimits,
  urlCleanerTrackingParameters,
} from '../client/src/lib/url-cleaner.ts';

assert.deepEqual(urlCleanerTrackingParameters, ['utm_*', 'fbclid', 'gclid']);

// Only the explicit tracking inventory is removed; order and duplicate fields survive.
assert.equal(
  cleanUrl('https://example.test/path?a=1&utm_source=mail&a=2&gclid=x&keep=3&utm_source=again'),
  'https://example.test/path?a=1&a=2&keep=3',
);
assert.equal(cleanUrl('https://example.test/path?utm_source=one&utm_medium=two#frag'), 'https://example.test/path#frag');
assert.equal(cleanUrl('https://example.test/path?keep=1&keep=2#frag%2Fraw'), 'https://example.test/path?keep=1&keep=2#frag%2Fraw');

// Encoded names are recognized, while retained values and spelling stay byte-for-byte intact.
assert.equal(
  cleanUrl('https://example.test/%D9%85%D8%B3%D8%A7%D8%B1?%75%74%6d_source=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7&x=%2F%D9%86%D8%B5#%D9%82%D8%B7%D8%B9%D8%A9'),
  'https://example.test/%D9%85%D8%B3%D8%A7%D8%B1?x=%2F%D9%86%D8%B5#%D9%82%D8%B7%D8%B9%D8%A9',
);
assert.equal(cleanUrl('https://example.test/?UTM_Source=case&FbClId=case&x=عربي'), 'https://example.test/?x=عربي');

// Non-tracking fields, raw path text, empty values and an empty field remain intact.
assert.equal(cleanUrl('http://example.test/a%2fb?x=&keep&=value&&utm_term=z#frag'), 'http://example.test/a%2fb?x=&keep&=value&#frag');
assert.equal(cleanUrl('https://example.test/a%2Fb?x=1#frag?utm_source=not-query'), 'https://example.test/a%2Fb?x=1#frag?utm_source=not-query');
assert.equal(cleanUrl('https://example.test/no-query#عربي'), 'https://example.test/no-query#عربي');

const expectError = (input: unknown, code: UrlCleanerError['code']) => {
  assert.throws(
    () => cleanUrl(input as string),
    (error: unknown) => error instanceof UrlCleanerError && error.code === code,
  );
};

// Ambiguous or unsafe inputs are rejected instead of being guessed.
expectError('', 'invalid-input');
expectError(null, 'invalid-input');
expectError('example.test/path?utm_source=x', 'invalid-url');
expectError('ftp://example.test/path?utm_source=x', 'unsupported-protocol');
expectError('https://user:password@example.test/path?x=1', 'credentials-not-allowed');
expectError('https://@example.test/path?x=1', 'credentials-not-allowed');
expectError('https:example.test/path?x=1', 'invalid-url');
expectError('https://example.test\\path?x=1', 'invalid-url');
expectError('https://example.test/path?utm%ZZ=x', 'invalid-url');
expectError('https://example.test/path with-space?x=1', 'invalid-url');

// Explicit resource boundaries reject unreasonable inputs.
expectError('https://example.test/' + 'a'.repeat(urlCleanerLimits.maxInputCharacters), 'input-too-large');
expectError(`https://example.test/?${Array.from({ length: urlCleanerLimits.maxQueryParameters + 1 }, (_, i) => `x${i}=1`).join('&')}`, 'query-too-large');
expectError(`https://example.test/?${'x'.repeat(urlCleanerLimits.maxParameterCharacters + 1)}=1`, 'query-too-large');

console.log('url-cleaner: all assertions passed');
