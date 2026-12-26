import assert from 'node:assert/strict';
import { calculateCaptionBarLayout, wrapCaptionText } from '../client/src/lib/second-tools/images.ts';

const measure = (value: string) => value.length * 10;
const layout = calculateCaptionBarLayout(400, 200, 'Arabic عربي caption', 20, 'bottom', measure);
assert.equal(layout.outputWidth, 400);
assert.equal(layout.outputHeight, 200 + layout.barHeight);
assert.deepEqual(layout.lines, ['Arabic عربي caption']);

const wrapped = wrapCaptionText('one two three four', 75, measure);
assert.deepEqual(wrapped, ['one two', 'three', 'four']);
const longWord = wrapCaptionText('abcdefghij', 35, measure);
assert.deepEqual(longWord, ['abc', 'def', 'ghi', 'j']);
assert.deepEqual(wrapCaptionText('😀😀', 20, measure), ['😀', '😀']);
assert.throws(() => wrapCaptionText('x'.repeat(10_001), 75, measure), /10,000/);
assert.throws(() => wrapCaptionText('x '.repeat(500), 10, measure), /120 lines/);
assert.throws(() => wrapCaptionText('', 100, measure), /Enter a caption/);
assert.throws(() => calculateCaptionBarLayout(20_001, 1, 'x', 20, 'top', measure), /20,000/);
assert.throws(() => calculateCaptionBarLayout(10_000, 10_000, 'x', 20, 'top', measure), /100-megapixel/);
assert.throws(() => calculateCaptionBarLayout(400, 200, 'x', 7, 'top', measure), /8 to 180/);
assert.throws(() => calculateCaptionBarLayout(400, 200, 'x', 20, 'middle' as 'top', measure), /top or bottom/);

console.log('caption-bar regression: ok');
