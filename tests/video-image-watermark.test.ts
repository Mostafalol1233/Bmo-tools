import assert from 'node:assert/strict';
import { planVideoImageWatermark } from '../client/src/lib/second-tools/video';

const center = planVideoImageWatermark(1280, 720, 400, 200, 20, 'center');
assert.deepEqual(center, { x: 512, y: 296, width: 256, height: 128 });
const bottomRight = planVideoImageWatermark(1280, 720, 400, 200, 20, 'bottom-right');
assert.deepEqual(bottomRight, { x: 1000, y: 568, width: 256, height: 128 });
const portrait = planVideoImageWatermark(1280, 720, 100, 800, 80, 'top-left');
assert.equal(portrait.height, 360);
assert.ok(portrait.width < 1280);
assert.ok(portrait.y > 0);

assert.throws(() => planVideoImageWatermark(1280, 720, 400, 200, 81, 'center'), /between 5% and 80%/);
assert.throws(() => planVideoImageWatermark(1280, 720, 20_001, 50, 20, 'center'), /sides are limited/);
assert.throws(() => planVideoImageWatermark(1280, 720, 400, 200, 20, 'diagonal' as never), /valid watermark position/);

console.log('Video image watermark tests passed: aspect-preserving fit, placements, and image/input limits.');
