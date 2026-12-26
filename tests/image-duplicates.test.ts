import assert from 'node:assert/strict';
import { computeImageHash, findDuplicateImageGroups, findDuplicateImageGroupsFromHashes, imageHashDistance } from '../client/src/lib/image-duplicates';

const image = (id: string, width: number, height: number, paint: (x: number, y: number) => [number, number, number, number]) => {
  const data = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) data.set(paint(x, y), (y * width + x) * 4);
  return { id, width, height, data };
};
const split = (id: string, width = 8, height = 8) => image(id, width, height, (x, y) => {
  const bright = x >= width / 2;
  return bright ? [240 - y, 240 - y, 240 - y, 255] : [20 + y, 20 + y, 20 + y, 255];
});
const inverted = image('inverted', 8, 8, (x, y) => x < 4 ? [240 - y, 240 - y, 240 - y, 255] : [20 + y, 20 + y, 20 + y, 255]);

const original = split('original');
const resized = split('resized', 16, 4);
assert.equal(computeImageHash(original).length, 16);
assert.equal(imageHashDistance(computeImageHash(original), computeImageHash(resized)), 0, 'same broad layout should survive resizing');
assert.ok(imageHashDistance(computeImageHash(original), computeImageHash(inverted)) > 20, 'different layout should not look like a duplicate');

const groups = findDuplicateImageGroups([original, resized, inverted], 2);
assert.deepEqual(groups.map((group) => group.ids), [['original', 'resized']]);
assert.deepEqual(findDuplicateImageGroupsFromHashes([
  { id: 'original', hash: computeImageHash(original) },
  { id: 'resized', hash: computeImageHash(resized) },
  { id: 'inverted', hash: computeImageHash(inverted) },
], 2), groups);
assert.deepEqual(findDuplicateImageGroups([original, inverted], 0), []);
assert.throws(() => findDuplicateImageGroupsFromHashes([{ id: 'bad', hash: 'nope' }, { id: 'other', hash: '0000000000000000' }]), /16-character/);

assert.throws(() => findDuplicateImageGroups([original], 2), /between 2/);
assert.throws(() => findDuplicateImageGroups([original, resized], 65), /0 to 64/);
assert.throws(() => findDuplicateImageGroups([original, { ...resized, id: 'original' }]), /unique/);
assert.throws(() => computeImageHash({ id: 'bad', width: 1, height: 1, data: new Uint8Array(3) }), /exactly 4/);
assert.throws(() => imageHashDistance('abc', '0000000000000000'), /16-character/);
console.log('image-duplicates: passed (hashing, resize tolerance, distance, grouping, and safety validation)');
