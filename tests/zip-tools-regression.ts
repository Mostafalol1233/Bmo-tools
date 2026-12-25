import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { archiveLimits, readArchive, streamEntry, unsafeArchivePath, uniqueName } from '../client/src/components/zip-tools';

const used = new Set<string>();
assert.equal(uniqueName('report.txt', used), 'report.txt');
assert.equal(uniqueName('report.txt', used), 'report (2).txt');
assert.equal(uniqueName('README', used), 'README');
assert.equal(uniqueName('README', used), 'README (2)');
for (const path of ['../outside.txt', '/absolute.txt', 'C:/absolute.txt', 'folder/../file.txt', 'folder\\..\\file.txt']) {
  assert.equal(unsafeArchivePath(path), true, `expected unsafe path: ${path}`);
}
assert.equal(unsafeArchivePath('folder/'), false);
assert.equal(unsafeArchivePath('folder//file.txt'), false);
assert.equal(unsafeArchivePath('folder/file.txt'), false);

function corruptChecksum(input: Uint8Array, name: string) {
  const data = input.slice();
  for (let index = 0; index <= data.length - 46;) {
    if (data[index] !== 0x50 || data[index + 1] !== 0x4b || data[index + 2] !== 0x01 || data[index + 3] !== 0x02) { index += 1; continue; }
    const view = new DataView(data.buffer, data.byteOffset + index);
    const nameLength = view.getUint16(28, true);
    const extraLength = view.getUint16(30, true);
    const commentLength = view.getUint16(32, true);
    const entryName = new TextDecoder().decode(data.subarray(index + 46, index + 46 + nameLength));
    if (entryName === name) { data[index + 16] ^= 0xff; return data; }
    index += 46 + nameLength + extraLength + commentLength;
  }
  throw new Error(`Missing central-directory entry: ${name}`);
}

const zip = new JSZip();
zip.folder('nested')?.file('hello.txt', 'hello');
zip.file('empty.txt', '');
const bytes = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
const entries = readArchive(bytes);
assert.equal(entries.some((file) => file.dir && file.fileNameStr === 'nested/'), true);
assert.equal(archiveLimits(entries).uncompressed, 5);
const nested = entries.find((file) => file.fileNameStr === 'nested/hello.txt');
const empty = entries.find((file) => file.fileNameStr === 'empty.txt');
assert.ok(nested && empty);
assert.equal(await (await streamEntry(nested, 5)).text(), 'hello');
assert.equal((await streamEntry(empty, 0)).size, 0);

for (const name of ['nested/hello.txt', 'empty.txt']) {
  const bad = readArchive(corruptChecksum(bytes, name)).find((file) => file.fileNameStr === name);
  assert.ok(bad);
  await assert.rejects(streamEntry(bad, 10), /CRC32 mismatch/);
}

const unsafeZip = new JSZip();
unsafeZip.file('../escape.txt', 'no');
const unsafeBytes = await unsafeZip.generateAsync({ type: 'uint8array' });
assert.throws(() => readArchive(unsafeBytes), /Unsafe archive path/);

const expansion = new JSZip();
expansion.file('expanded.bin', new Uint8Array(4 * 1024 * 1024).fill(65));
const expansionBytes = await expansion.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
assert.ok(expansionBytes.length < 10000, 'fixture must have a high expansion ratio');
const expansionFile = readArchive(expansionBytes)[0];
await assert.rejects(streamEntry(expansionFile, 1024), /exceeded/);

assert.throws(() => readArchive(Uint8Array.from([0x00, 0x01, 0x02, 0x03])));
const tooMany = new JSZip();
for (let index = 0; index < 201; index += 1) tooMany.file(`entry-${index}.txt`, 'x');
const tooManyBytes = await tooMany.generateAsync({ type: 'uint8array' });
assert.throws(() => readArchive(tooManyBytes), /more than 200 entries/);

// Forging the header's record count must not bypass the parser-time limit.
const dishonestCount = tooManyBytes.slice();
const end = dishonestCount.length - 22;
assert.deepEqual(Array.from(dishonestCount.subarray(end, end + 4)), [0x50, 0x4b, 0x05, 0x06]);
const endView = new DataView(dishonestCount.buffer, dishonestCount.byteOffset + end);
endView.setUint16(8, 1, true);
endView.setUint16(10, 1, true);
assert.throws(() => readArchive(dishonestCount), /more than 200 entries/);

// JSZip ordinarily accepts this inconsistency, but silently omitting records is unsafe.
const missingRecord = bytes.slice();
const smallEnd = missingRecord.length - 22;
const missingView = new DataView(missingRecord.buffer, missingRecord.byteOffset + smallEnd);
missingView.setUint16(8, entries.length + 1, true);
missingView.setUint16(10, entries.length + 1, true);
assert.throws(() => readArchive(missingRecord), /incomplete central directory/);
console.log('ZIP safety regression passed.');
