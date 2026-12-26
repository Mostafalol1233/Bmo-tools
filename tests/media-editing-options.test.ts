import assert from 'node:assert/strict';
import { inspectImageMetadata } from '../client/src/lib/image-metadata';
import { validatePlaceholderImageOptions } from '../client/src/lib/placeholder-image';
import { validateCustomVideoSize, validateVideoFlip, validateVideoRotation, videoVolumeGain } from '../client/src/lib/video-editing-options';

function writeTiffFixture() {
  const make = Buffer.from('Canon\0', 'ascii');
  const model = Buffer.from('EOS 80D\0', 'ascii');
  const date = Buffer.from('2026:12:26 08:27:00\0', 'ascii');
  const ifd0Offset = 8;
  const ifd0DataOffset = 8 + 2 + 4 * 12 + 4;
  const makeOffset = ifd0DataOffset;
  const modelOffset = makeOffset + make.length;
  const dateOffset = modelOffset + model.length;
  const exifIfdOffset = dateOffset + date.length;
  const exifEntryCount = 3;
  const focalOffset = exifIfdOffset + 2 + exifEntryCount * 12 + 4;
  const tiff = Buffer.alloc(focalOffset + 8);
  tiff.write('II', 0, 'ascii');
  tiff.writeUInt16LE(42, 2);
  tiff.writeUInt32LE(ifd0Offset, 4);
  tiff.writeUInt16LE(4, ifd0Offset);

  const writeEntry = (offset: number, tag: number, type: number, count: number, value: number, inlineShort = false) => {
    tiff.writeUInt16LE(tag, offset);
    tiff.writeUInt16LE(type, offset + 2);
    tiff.writeUInt32LE(count, offset + 4);
    if (inlineShort) tiff.writeUInt16LE(value, offset + 8);
    else tiff.writeUInt32LE(value, offset + 8);
  };
  const entry0 = ifd0Offset + 2;
  writeEntry(entry0, 0x010f, 2, make.length, makeOffset);
  writeEntry(entry0 + 12, 0x0110, 2, model.length, modelOffset);
  writeEntry(entry0 + 24, 0x0112, 3, 1, 6, true);
  writeEntry(entry0 + 36, 0x8769, 4, 1, exifIfdOffset);
  tiff.writeUInt32LE(0, ifd0Offset + 2 + 4 * 12);
  make.copy(tiff, makeOffset);
  model.copy(tiff, modelOffset);
  date.copy(tiff, dateOffset);

  tiff.writeUInt16LE(exifEntryCount, exifIfdOffset);
  const exifEntry = exifIfdOffset + 2;
  writeEntry(exifEntry, 0x9003, 2, date.length, dateOffset);
  writeEntry(exifEntry + 12, 0x8827, 3, 1, 100, true);
  writeEntry(exifEntry + 24, 0x920a, 5, 1, focalOffset);
  tiff.writeUInt32LE(0, exifIfdOffset + 2 + exifEntryCount * 12);
  tiff.writeUInt32LE(50, focalOffset);
  tiff.writeUInt32LE(1, focalOffset + 4);
  return tiff;
}

function jpegWithExif(tiff: Buffer) {
  const signature = Buffer.from([0xff, 0xd8, 0xff, 0xe1]);
  const identifier = Buffer.from('Exif\0\0', 'ascii');
  const segmentLength = 2 + identifier.length + tiff.length;
  const segment = Buffer.alloc(2);
  segment.writeUInt16BE(segmentLength);
  return Buffer.concat([signature, segment, identifier, tiff, Buffer.from([0xff, 0xd9])]);
}

function pngWithExif(tiff: Buffer) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const exif = Buffer.alloc(12 + tiff.length);
  exif.writeUInt32BE(tiff.length, 0);
  exif.write('eXIf', 4, 'ascii');
  tiff.copy(exif, 8);
  const iend = Buffer.alloc(12);
  iend.write('IEND', 4, 'ascii');
  return Buffer.concat([signature, exif, iend]);
}

const tiff = writeTiffFixture();
const jpegReport = inspectImageMetadata(jpegWithExif(tiff));
assert.equal(jpegReport.format, 'JPEG');
assert.equal(jpegReport.exifFound, true);
assert.equal(jpegReport.fields.cameraMake, 'Canon');
assert.equal(jpegReport.fields.cameraModel, 'EOS 80D');
assert.equal(jpegReport.fields.orientation, '6 (rotated 90° clockwise)');
assert.equal(jpegReport.fields.dateTimeOriginal, '2026:12:26 08:27:00');
assert.equal(jpegReport.fields.iso, '100');
assert.equal(jpegReport.fields.focalLength, '50 mm');
assert.deepEqual(jpegReport.warnings, []);

const pngReport = inspectImageMetadata(pngWithExif(tiff));
assert.equal(pngReport.format, 'PNG');
assert.equal(pngReport.fields.cameraMake, 'Canon');
assert.equal(pngReport.fields.gpsLatitude, undefined);
assert.equal(inspectImageMetadata(new Uint8Array([0, 1, 2, 3])).exifFound, false);
const malformedTiff = Buffer.from([0x49, 0x49, 42, 0, 9, 0, 0, 0, 0, 0]);
const malformedReport = inspectImageMetadata(malformedTiff);
assert.equal(malformedReport.format, 'TIFF');
assert.ok(malformedReport.warnings.length > 0, 'malformed TIFF offsets should be reported, not crash the caller');
assert.throws(() => inspectImageMetadata(new Uint8Array(64 * 1024 * 1024 + 1)), /64 MiB/);

assert.deepEqual(validatePlaceholderImageOptions({ width: '1280', height: '720', format: 'png', background: '#abc', textColor: '#123456', label: 'Preview', fontSize: '48' }), {
  width: 1280, height: 720, format: 'png', background: '#aabbcc', textColor: '#123456', label: 'Preview', fontSize: 48,
});
assert.equal(validatePlaceholderImageOptions({ width: '4000', height: '4000', format: 'jpg', background: '#fff', textColor: '#000', label: '', fontSize: '8' }).format, 'jpg');
assert.throws(() => validatePlaceholderImageOptions({ width: '4096', height: '4096', format: 'png', background: '#fff', textColor: '#000', fontSize: '8' }), /pixels total/);
assert.throws(() => validatePlaceholderImageOptions({ width: '10.5', height: '10', format: 'png', background: '#fff', textColor: '#000', fontSize: '8' }), /whole number/);
assert.throws(() => validatePlaceholderImageOptions({ width: '10', height: '10', format: 'png', background: 'red', textColor: '#000', fontSize: '8' }), /hex color/);
assert.throws(() => validatePlaceholderImageOptions({ width: '10', height: '10', format: 'svg', background: '#fff', textColor: '#000', fontSize: '8' }), /PNG, JPG or WebP/);

assert.deepEqual(validateCustomVideoSize('640', '360', 'contain'), { width: 640, height: 360, fit: 'contain' });
assert.deepEqual(validateCustomVideoSize(1920, 1080, 'stretch').fit, 'stretch');
assert.throws(() => validateCustomVideoSize(3840, 3840, 'cover'), /contain or stretch/);
assert.throws(() => validateCustomVideoSize(15, 16, 'contain'), /whole number/);
assert.deepEqual(validateVideoRotation(320, 180, 90), { width: 180, height: 320, radians: Math.PI / 2, degrees: 90 });
assert.deepEqual([validateVideoRotation(320, 180, 0).width, validateVideoRotation(320, 180, 0).height], [320, 180]);
assert.deepEqual([validateVideoRotation(320, 180, 45).width, validateVideoRotation(320, 180, 45).height], [354, 354]);
assert.throws(() => validateVideoRotation(320, 180, 360), /0 to 359/);
assert.equal(validateVideoFlip('vertical'), 'vertical');
assert.equal(validateVideoFlip('both'), 'both');
assert.throws(() => validateVideoFlip('diagonal'), /Choose no flip/);
assert.equal(videoVolumeGain(0), 0);
assert.equal(videoVolumeGain(100), 1);
assert.equal(videoVolumeGain(150), 1.5);
assert.equal(videoVolumeGain(200), 2);
assert.throws(() => videoVolumeGain(201), /0 to 200/);
assert.throws(() => videoVolumeGain(50.5), /whole percentage/);

console.log('media-editing-options: passed (JPEG/PNG/TIFF EXIF parsing, placeholder limits, custom resize/rotation, flips, and audio gain validation)');
