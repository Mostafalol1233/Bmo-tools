import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('dist/public');
const site = 'https://tools.iammo.dev';
const imageUrl = `${site}/og-image.png`;

function imageDimensions(filename) {
  const image = fs.readFileSync(path.join(publicDir, filename));
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${filename} is not a PNG`);
  return [image.readUInt32BE(16), image.readUInt32BE(20)];
}
assert.deepEqual(imageDimensions('og-image.png'), [1200, 675]);
assert.deepEqual(imageDimensions('favicon-192.png'), [192, 192]);
assert.deepEqual(imageDimensions('apple-touch-icon.png'), [180, 180]);

for (const [file, canonical] of [
  ['index.html', `${site}/`],
  ['tools/invoice-generator/index.html', `${site}/tools/invoice-generator`],
  ['tools/resume-generator/index.html', `${site}/tools/resume-generator`],
  ['tools/qr-code-generator/index.html', `${site}/tools/qr-code-generator`],
]) {
  const html = fs.readFileSync(path.join(publicDir, file), 'utf8');
  for (const tag of [
    `<meta property="og:url" content="${canonical}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="675" />',
    '<meta property="og:image:alt" content="BMO Tools — Everyday tools, made simple" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:image" content="${imageUrl}" />`,
    '<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />',
    'data-bmo-website-schema',
  ]) assert.ok(html.includes(tag), `${file}: missing ${tag}`);
  assert.equal((html.match(/property="og:image"/g) || []).length, 1, `${file}: duplicate og:image`);
}
console.log('Share metadata and icon regressions passed.');
