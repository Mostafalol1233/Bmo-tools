import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { archiveLimits, streamEntry, unsafeArchivePath, uniqueName } from '../client/src/components/zip-tools';

const used = new Set<string>();
assert.equal(uniqueName('report.txt', used), 'report.txt');
assert.equal(uniqueName('report.txt', used), 'report (2).txt');
assert.equal(uniqueName('report.txt', used), 'report (3).txt');
assert.equal(uniqueName('README', used), 'README');
assert.equal(uniqueName('README', used), 'README (2)');

for (const path of ['../outside.txt', '/absolute.txt', 'C:/absolute.txt', 'folder/../file.txt', 'folder\\..\\file.txt']) {
  assert.equal(unsafeArchivePath(path), true, `expected unsafe path: ${path}`);
}
assert.equal(unsafeArchivePath('folder/'), false, 'ordinary directory entries must be accepted');
assert.equal(unsafeArchivePath('folder//file.txt'), false);
assert.equal(unsafeArchivePath('folder/file.txt'), false);

const nestedZip = new JSZip();
nestedZip.folder('nested')?.file('hello.txt', 'hello');
const nestedLoaded = await JSZip.loadAsync(await nestedZip.generateAsync({ type: 'uint8array' }), { checkCRC32: false });
const nestedFiles = Object.values(nestedLoaded.files);
assert.equal(nestedFiles.some((file) => file.dir && file.name === 'nested/'), true);
assert.equal(archiveLimits(nestedFiles).uncompressed, 5);
const nestedFile = nestedFiles.find((file) => !file.dir);
assert.ok(nestedFile);
assert.equal((await streamEntry(nestedFile, 5)).size, 5);

// CRC is checked only while the bounded entry stream emits actual bytes.
const validZipBytes = await nestedZip.generateAsync({ type: 'uint8array' });
const corruptCrcZip = validZipBytes.slice();
let centralDirectory = -1;
for (let index = 0; index <= corruptCrcZip.length - 46;) {
  if (corruptCrcZip[index] !== 0x50 || corruptCrcZip[index + 1] !== 0x4b || corruptCrcZip[index + 2] !== 0x01 || corruptCrcZip[index + 3] !== 0x02) {
    index += 1;
    continue;
  }
  const view = new DataView(corruptCrcZip.buffer, corruptCrcZip.byteOffset + index);
  const nameLength = view.getUint16(28, true);
  const extraLength = view.getUint16(30, true);
  const commentLength = view.getUint16(32, true);
  const entryName = new TextDecoder().decode(corruptCrcZip.subarray(index + 46, index + 46 + nameLength));
  if (entryName === 'nested/hello.txt') { centralDirectory = index; break; }
  index += 46 + nameLength + extraLength + commentLength;
}
assert.notEqual(centralDirectory, -1, 'central directory must contain the target file entry');
corruptCrcZip[centralDirectory + 16] ^= 0xff;
const corruptCrcLoaded = await JSZip.loadAsync(corruptCrcZip, { checkCRC32: false });
const corruptCrcFile = Object.values(corruptCrcLoaded.files).find((file) => !file.dir);
assert.ok(corruptCrcFile);
await assert.rejects(streamEntry(corruptCrcFile, 5), /CRC32 mismatch/);

const unsafeZip = new JSZip();
unsafeZip.file('../escape.txt', 'no');
const unsafeLoaded = await JSZip.loadAsync(await unsafeZip.generateAsync({ type: 'uint8array' }));
assert.throws(() => archiveLimits(Object.values(unsafeLoaded.files)), /Unsafe archive path/);

// Central-directory sizes are not trusted: spoofing one must not reject a small entry.
const misleading = new JSZip();
misleading.file('metadata.txt', 'content');
const misleadingLoaded = await JSZip.loadAsync(await misleading.generateAsync({ type: 'uint8array' }));
const misleadingFile = Object.values(misleadingLoaded.files)[0] as JSZip.JSZipObject & { _data: { uncompressedSize: number } };
misleadingFile._data.uncompressedSize = Number.MAX_SAFE_INTEGER;
assert.doesNotThrow(() => archiveLimits([misleadingFile]));
await assert.rejects(streamEntry(misleadingFile, 100), /size mismatch/);

// The stream stops on actual emitted bytes, even when metadata claims a tiny entry.
const expansion = new JSZip();
expansion.file('expanded.bin', new Uint8Array(4096).fill(65));
const expansionLoaded = await JSZip.loadAsync(await expansion.generateAsync({ type: 'uint8array' }));
const expansionFile = Object.values(expansionLoaded.files)[0];
const expansionData = expansionFile as JSZip.JSZipObject & { _data: { uncompressedSize: number } };
expansionData._data.uncompressedSize = 1;
await assert.rejects(streamEntry(expansionFile, 1024), /exceeded/);

const malformed = Uint8Array.from([0x00, 0x01, 0x02, 0x03]);
await assert.rejects(JSZip.loadAsync(malformed, { checkCRC32: false }));

const tooMany = new JSZip();
for (let index = 0; index < 201; index += 1) tooMany.file(`entry-${index}.txt`, 'x');
const tooManyLoaded = await JSZip.loadAsync(await tooMany.generateAsync({ type: 'uint8array' }));
assert.throws(() => archiveLimits(Object.values(tooManyLoaded.files)), /more than 200 entries/);

console.log('ZIP safety regression passed.');
