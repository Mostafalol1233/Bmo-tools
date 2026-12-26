// Optional end-to-end regression: run with a local dev server on BMO_BASE_URL
// (default http://127.0.0.1:5000). Requires Chromium, ffmpeg, and ffprobe.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import WebSocket from 'ws';

const base = process.env.BMO_BASE_URL || 'http://127.0.0.1:5000';
const chrome = process.env.CHROMIUM_PATH || 'chromium';
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'bmo-video-logo-test-'));
const profile = path.join(temp, 'chrome');
const downloadDir = path.join(temp, 'downloads');
fs.mkdirSync(downloadDir);
const video = path.join(temp, 'source.webm');
const patternVideo = path.join(temp, 'split-colors.webm');
const logo = path.join(temp, 'logo.png');
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function command(name, args, options = {}) {
  return execFileSync(name, args, { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 8 * 1024 * 1024, ...options });
}
async function until(fn, description, timeout = 30000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const value = await fn();
    if (value) return value;
    await delay(200);
  }
  throw new Error(`Timed out waiting for ${description}`);
}

let browser;
let socket;
try {
  command('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=red:s=40x40:d=0.1', '-frames:v', '1', '-threads', '1', logo]);
  command('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=blue:s=320x180:r=15:d=2', '-f', 'lavfi', '-i', 'sine=frequency=440:sample_rate=44100:duration=2', '-shortest', '-c:v', 'libvpx', '-deadline', 'realtime', '-cpu-used', '8', '-c:a', 'libopus', video]);
  command('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=yellow:s=320x180:r=15:d=2,drawbox=x=0:y=0:w=160:h=90:color=red:t=fill,drawbox=x=160:y=0:w=160:h=90:color=green:t=fill,drawbox=x=0:y=90:w=160:h=90:color=blue:t=fill', '-f', 'lavfi', '-i', 'sine=frequency=440:sample_rate=44100:duration=2', '-shortest', '-c:v', 'libvpx', '-deadline', 'realtime', '-cpu-used', '8', '-c:a', 'libopus', patternVideo]);

  const health = await fetch(base);
  assert.ok(health.ok, `Local app server at ${base} returned ${health.status}`);
  browser = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  const activePort = path.join(profile, 'DevToolsActivePort');
  await until(() => fs.existsSync(activePort), 'Chromium debugging endpoint', 20000);
  const port = fs.readFileSync(activePort, 'utf8').split('\n')[0];
  const targetResponse = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
  if (!targetResponse.ok) throw new Error(`Chromium could not create a test tab (${targetResponse.status})`);
  const target = await targetResponse.json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await once(socket, 'open');
  let sequence = 0;
  const requests = new Map();
  socket.on('message', (buffer) => {
    const message = JSON.parse(buffer.toString());
    const pending = requests.get(message.id);
    if (!pending) return;
    requests.delete(message.id);
    if (message.error) pending.reject(new Error(`${message.error.message} (${message.id})`));
    else pending.resolve(message.result);
  });
  const cdp = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    requests.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await cdp('Runtime.evaluate', { expression, returnByValue: true, userGesture: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  const runVideoTool = async (toolId, inputPath, fields) => {
    await cdp('Page.navigate', { url: `${base}/tools/${toolId}` });
    await until(() => evaluate(`!!document.querySelector('#file-${toolId}')`), `${toolId} file picker`);
    const documentNode = await cdp('DOM.getDocument', { depth: 1 });
    const input = await cdp('DOM.querySelector', { nodeId: documentNode.root.nodeId, selector: `#file-${toolId}` });
    await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [inputPath] });
    const encoded = JSON.stringify(fields);
    await evaluate(`(() => { for (const [key,value] of Object.entries(${encoded})) { const e=document.querySelector('#${toolId}-'+key); if(!e) throw new Error('Missing video field '+key); const p=e instanceof HTMLSelectElement?HTMLSelectElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(e,value); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); } })()`);
    const previous = new Set(fs.readdirSync(downloadDir));
    await evaluate("document.querySelector('form button[type=submit]').click()");
    await until(async () => {
      const state = JSON.parse(await evaluate("JSON.stringify({error:document.querySelector('[role=alert]')?.textContent||'',done:!!document.querySelector('[role=status] ul button')})"));
      if (state.error) throw new Error(`${toolId} UI failed: ${state.error}`);
      return state.done;
    }, `${toolId} recording`, 60000);
    await evaluate("document.querySelector('[role=status] ul button').click()");
    return await until(() => {
      const files = fs.readdirSync(downloadDir).filter((name) => !previous.has(name) && name.endsWith('.webm') && !name.endsWith('.crdownload'));
      return files.length ? path.join(downloadDir, files[files.length - 1]) : null;
    }, `${toolId} WebM download`, 20000);
  };
  const probeVideo = (file) => JSON.parse(command('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,width,height', '-of', 'json', file], { encoding: 'utf8' }));
  const meanVolume = async (file) => {
    const process = spawn('ffmpeg', ['-hide_banner', '-i', file, '-af', 'volumedetect', '-vn', '-f', 'null', '-'], { stdio: ['ignore', 'ignore', 'pipe'] });
    let log = '';
    process.stderr.on('data', (chunk) => { log += chunk; });
    const [exitCode] = await once(process, 'close');
    assert.equal(exitCode, 0, `Unable to inspect audio in ${path.basename(file)}`);
    return Number(/mean_volume:\s*(-?[\d.]+) dB/.exec(log)?.[1]);
  };
  await cdp('Page.enable');
  await cdp('DOM.enable');
  await cdp('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: downloadDir });
  await cdp('Page.navigate', { url: `${base}/tools/video-logo-watermark` });
  await until(() => evaluate("!!document.querySelector('#file-video-logo-watermark')"), 'video watermark file picker');
  const documentNode = await cdp('DOM.getDocument', { depth: 1 });
  const input = await cdp('DOM.querySelector', { nodeId: documentNode.root.nodeId, selector: '#file-video-logo-watermark' });
  assert.ok(input.nodeId, 'Video watermark file picker is missing');
  await cdp('DOM.setFileInputFiles', { nodeId: input.nodeId, files: [video, logo] });
  assert.equal(await evaluate("document.querySelector('#file-video-logo-watermark').files.length"), 2);
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await until(async () => {
    const state = await evaluate("JSON.stringify({error: document.querySelector('[role=alert]')?.textContent || '', done: !!document.querySelector('[role=status] ul button')})");
    const parsed = JSON.parse(state);
    if (parsed.error) throw new Error(`Watermark UI failed: ${parsed.error}`);
    return parsed.done;
  }, 'video watermark recording', 60000);
  await evaluate("document.querySelector('[role=status] ul button').click()");
  const output = await until(() => {
    const files = fs.readdirSync(downloadDir).filter((name) => name.endsWith('.webm'));
    return files.length ? path.join(downloadDir, files[0]) : null;
  }, 'downloaded WebM', 20000);
  const probe = JSON.parse(command('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,width,height', '-of', 'json', output], { encoding: 'utf8' }));
  assert.ok(probe.streams.some((stream) => stream.codec_type === 'audio'), 'Export lost its audio stream');
  const resultVideo = probe.streams.find((stream) => stream.codec_type === 'video');
  assert.deepEqual([resultVideo?.width, resultVideo?.height], [320, 180]);
  const pixels = command('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-ss', '0.8', '-i', output, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  const pixel = (x, y) => [...pixels.subarray((y * 320 + x) * 3, (y * 320 + x) * 3 + 3)];
  const redLogo = pixel(270, 130);
  const blueBackground = pixel(10, 10);
  assert.ok(redLogo[0] > 120 && redLogo[2] < 150, `Expected bottom-right red logo, got ${redLogo}`);
  assert.ok(blueBackground[2] > 180 && blueBackground[0] < 50, `Expected blue background, got ${blueBackground}`);
  const volumeRun = spawn('ffmpeg', ['-hide_banner', '-i', output, '-af', 'volumedetect', '-vn', '-f', 'null', '-'], { stdio: ['ignore', 'ignore', 'pipe'] });
  let volumeLog = '';
  volumeRun.stderr.on('data', (chunk) => { volumeLog += chunk; });
  const [volumeExit] = await once(volumeRun, 'close');
  assert.equal(volumeExit, 0, 'Unable to inspect recorded audio');
  const mean = Number(/mean_volume:\s*(-?[\d.]+) dB/.exec(volumeLog)?.[1]);
  assert.ok(Number.isFinite(mean) && mean > -50, `Recorded audio was silent or too quiet: ${mean} dB`);

  const resized = await runVideoTool('video-custom-resizer', video, { width: '160', height: '120', fit: 'contain' });
  const resizedProbe = probeVideo(resized);
  const resizedStream = resizedProbe.streams.find((stream) => stream.codec_type === 'video');
  assert.deepEqual([resizedStream?.width, resizedStream?.height], [160, 120]);
  const resizedPixels = command('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-ss', '0.8', '-i', resized, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  const resizedPixel = (x, y) => [...resizedPixels.subarray((y * 160 + x) * 3, (y * 160 + x) * 3 + 3)];
  assert.ok(resizedPixel(10, 10).every((channel) => channel < 55), `Contain fit should letterbox with black; got ${resizedPixel(10, 10)}`);
  assert.ok(resizedPixel(80, 60)[2] > 150, `Contain fit should preserve the blue source frame; got ${resizedPixel(80, 60)}`);

  const transformed = await runVideoTool('video-rotate-flip-custom', patternVideo, { degrees: '90', flip: 'vertical' });
  const transformedProbe = probeVideo(transformed);
  const transformedStream = transformedProbe.streams.find((stream) => stream.codec_type === 'video');
  assert.deepEqual([transformedStream?.width, transformedStream?.height], [180, 320]);
  const transformedPixels = command('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-ss', '0.8', '-i', transformed, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  const transformedPixel = (x, y) => [...transformedPixels.subarray((y * 180 + x) * 3, (y * 180 + x) * 3 + 3)];
  const topLeft = transformedPixel(45, 80); const topRight = transformedPixel(135, 80);
  const bottomLeft = transformedPixel(45, 240); const bottomRight = transformedPixel(135, 240);
  assert.ok(topLeft[0] > 140 && topLeft[1] < 90, `Rotated, vertically flipped frame should have red at top-left; got ${topLeft}`);
  assert.ok(topRight[2] > 140 && topRight[0] < 90, `Rotated, vertically flipped frame should have blue at top-right; got ${topRight}`);
  assert.ok(bottomLeft[1] > 100 && bottomLeft[0] < 90 && bottomLeft[2] < 90, `Rotated, vertically flipped frame should have green at bottom-left; got ${bottomLeft}`);
  assert.ok(bottomRight[0] > 140 && bottomRight[1] > 120 && bottomRight[2] < 100, `Rotated, vertically flipped frame should have yellow at bottom-right; got ${bottomRight}`);

  const panned = await runVideoTool('video-pan-zoom', patternVideo, { startZoom: '200', startX: '0', startY: '0', endZoom: '200', endX: '100', endY: '100' });
  const pannedProbe = probeVideo(panned);
  const pannedStream = pannedProbe.streams.find((stream) => stream.codec_type === 'video');
  assert.deepEqual([pannedStream?.width, pannedStream?.height], [320, 180]);
  assert.ok(pannedProbe.streams.some((stream) => stream.codec_type === 'audio'), 'Pan-and-zoom should retain an audio stream when capture is supported');
  const samplePannedPixel = async (seconds) => {
    const frame = command('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-ss', String(seconds), '-i', panned, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
    return [...frame.subarray((90 * 320 + 160) * 3, (90 * 320 + 160) * 3 + 3)];
  };
  const startCrop = await samplePannedPixel(0.2);
  const endCrop = await samplePannedPixel(1.7);
  assert.ok(startCrop[0] > 140 && startCrop[1] < 100 && startCrop[2] < 100, `Expected pan-and-zoom to begin on the red top-left crop, got ${startCrop}`);
  assert.ok(endCrop[0] > 130 && endCrop[1] > 110 && endCrop[2] < 100, `Expected pan-and-zoom to end on the yellow bottom-right crop, got ${endCrop}`);

  const inputMean = await meanVolume(video);
  const quieter = await runVideoTool('video-volume-adjuster', video, { percent: '50' });
  const quieterProbe = probeVideo(quieter);
  assert.ok(quieterProbe.streams.some((stream) => stream.codec_type === 'audio'), 'Volume adjustment should retain an audio stream');
  const quieterMean = await meanVolume(quieter);
  assert.ok(quieterMean < inputMean - 3 && quieterMean > inputMean - 9, `50% gain should lower mean audio by about 6 dB; input ${inputMean} dB, output ${quieterMean} dB`);
  console.log(`Video browser regressions passed: logo ${redLogo}, custom 160×120 resize, 90° + vertical flip, animated pan-and-zoom ${startCrop} → ${endCrop}, and 50% volume (${inputMean} → ${quieterMean} dB).`);
} finally {
  socket?.close();
  if (browser && browser.exitCode === null) {
    browser.kill('SIGTERM');
    await Promise.race([once(browser, 'exit').catch(() => undefined), delay(3000)]);
    if (browser.exitCode === null) browser.kill('SIGKILL');
  }
  fs.rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
