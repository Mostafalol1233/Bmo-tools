import assert from 'node:assert/strict';
import { qrSvg } from '../client/src/lib/next-tools/developer-generators';

const text = 'https://tools.iammo.dev/tools/qr-code-generator';
const square = await qrSvg(text, { style: 'square', foregroundColor: '#123456', backgroundColor: '#ffffff' });
assert.match(square, /fill="#123456"/);
assert.match(square, /viewBox="0 0 \d+ \d+"/);
assert.doesNotMatch(square, /<circle /);

const rounded = await qrSvg(text, { style: 'rounded' });
assert.match(rounded, /rx="0\.24"/);

const dots = await qrSvg(text, { style: 'dots' });
assert.match(dots, /<circle /);

const logo = await qrSvg(text, { style: 'rounded' }, 'data:image/png;base64,aGVsbG8=');
assert.match(logo, /<image href="data:image\/png;base64,aGVsbG8="/);
assert.match(logo, /preserveAspectRatio="xMidYMid meet"/);

await assert.rejects(() => qrSvg('  '), /Enter text/);
console.log('QR generator regressions passed.');
