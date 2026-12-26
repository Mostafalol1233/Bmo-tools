import assert from 'node:assert/strict';
import { calculatePanZoomCrop, interpolatePanZoom, validatePanZoomState } from '../client/src/lib/video-pan-zoom';

assert.deepEqual(calculatePanZoomCrop(320, 180, { zoomPct: 100, xPct: 100, yPct: 0 }), { x: 0, y: 0, width: 320, height: 180 });
assert.deepEqual(calculatePanZoomCrop(320, 180, { zoomPct: 200, xPct: 0, yPct: 0 }), { x: 0, y: 0, width: 160, height: 90 });
const end = calculatePanZoomCrop(320, 180, { zoomPct: 200, xPct: 100, yPct: 100 });
assert.deepEqual(end, { x: 160, y: 90, width: 160, height: 90 });
assert.deepEqual(interpolatePanZoom({ zoomPct: 100, xPct: 0, yPct: 0 }, { zoomPct: 200, xPct: 100, yPct: 80 }, 0.5), { zoomPct: 150, xPct: 50, yPct: 40 });
assert.equal(interpolatePanZoom({ zoomPct: 100, xPct: 0, yPct: 0 }, { zoomPct: 200, xPct: 100, yPct: 80 }, 2).zoomPct, 200);
assert.throws(() => validatePanZoomState({ zoomPct: 99, xPct: 0, yPct: 0 }), /100% to 400%/);
assert.throws(() => validatePanZoomState({ zoomPct: 200, xPct: 101, yPct: 0 }), /0% to 100%/);
assert.throws(() => calculatePanZoomCrop(0, 180, { zoomPct: 100, xPct: 0, yPct: 0 }), /dimensions must be positive/);
console.log('video-pan-zoom: passed crop geometry, keyframe interpolation, and validation tests');
