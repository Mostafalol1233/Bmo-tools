import type { SecondTool } from '@/lib/second-tool-catalog';
import { clamp, fileStem, makeOutput, requireFile, type OutputFile } from './common';
import { extractVideoFrames } from '@/lib/video-frames';
import { runSubtitleTool } from '@/lib/subtitles';
import { detectSceneCuts, frameDifference, sceneCutsCsv, validateSceneCutRequest, validateSceneCutSampleCount, VIDEO_SCENE_CUT_LIMITS } from '@/lib/video-scene-cuts';
import { validateCustomVideoSize, validateVideoFlip, validateVideoRotation, videoVolumeGain } from '@/lib/video-editing-options';
import { calculatePanZoomCrop, interpolatePanZoom, validatePanZoomState } from '@/lib/video-pan-zoom';

const MAX_RENDER_SECONDS = 180;
type LoadedVideo = { element: HTMLVideoElement; cleanup: () => void };
type RenderOptions = { start?: number; end?: number; speed?: number; mute?: boolean; audioOnly?: boolean; allowSilent?: boolean; watermarkImage?: ImageBitmap; bitrate?: number; volumeGain?: number; op: string; values: Record<string, string> };

function loadVideo(file: File): Promise<LoadedVideo> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const url = URL.createObjectURL(file);
    video.preload = 'auto'; video.playsInline = true; video.controls = false; video.src = url;
    video.style.cssText = 'position:fixed;left:-10000px;top:0;width:2px;height:2px;opacity:0;pointer-events:none;';
    document.body.appendChild(video);
    const cleanup = () => { video.pause(); video.removeAttribute('src'); video.load(); video.remove(); URL.revokeObjectURL(url); };
    const fail = () => { cleanup(); reject(new Error(`This browser cannot decode “${file.name}”. Try a supported MP4 or WebM file.`)); };
    video.addEventListener('loadedmetadata', () => {
      if (!Number.isFinite(video.duration) || video.videoWidth < 1 || video.videoHeight < 1) { fail(); return; }
      resolve({ element: video, cleanup });
    }, { once: true });
    video.addEventListener('error', fail, { once: true });
    video.load();
  });
}
function canvas(width: number, height: number) {
  const element = document.createElement('canvas'); element.width = Math.max(1, Math.ceil(width)); element.height = Math.max(1, Math.ceil(height));
  const ctx = element.getContext('2d'); if (!ctx) throw new Error('Canvas is not available in this browser.');
  return { element, ctx };
}
function canvasPng(canvasElement: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) => canvasElement.toBlob((blob) => blob ? resolve(blob) : reject(new Error('The video frame could not be encoded.')), 'image/png'));
}
async function seekTo(video: HTMLVideoElement, time: number) {
  const target = clamp(time, 0, Math.max(0, video.duration - 0.05));
  if (Math.abs(video.currentTime - target) < 0.02 && video.readyState >= 2) return;
  await new Promise<void>((resolve, reject) => {
    const onSeeked = () => { cleanup(); resolve(); };
    const onError = () => { cleanup(); reject(new Error('Could not seek to the requested video time.')); };
    const cleanup = () => { video.removeEventListener('seeked', onSeeked); video.removeEventListener('error', onError); };
    video.addEventListener('seeked', onSeeked, { once: true }); video.addEventListener('error', onError, { once: true });
    video.currentTime = target;
  });
}
function dimensions(video: HTMLVideoElement, op: string, values: Record<string, string>): [number, number] {
  const w = video.videoWidth; const h = video.videoHeight;
  if (op === 'videoRotate') return [h, w];
  if (op === 'videoResizeCustom') { const output = validateCustomVideoSize(values.width || 640, values.height || 360, values.fit || 'contain'); return [output.width, output.height]; }
  if (op === 'videoTransform') { const output = validateVideoRotation(w, h, values.degrees || 90); return [output.width, output.height]; }
  if (op === 'video720' || op === 'videoConvert') { const scale = Math.min(1, 1280 / w, 720 / h); return [Math.round(w * scale), Math.round(h * scale)]; }
  if (op === 'video480' || op === 'videoCompress') { const scale = Math.min(1, 854 / w, 480 / h); return [Math.round(w * scale), Math.round(h * scale)]; }
  if (op === 'videoPortrait') return [720, 1280];
  if (op === 'videoSquare') return [720, 720];
  if (op === 'videoCrop') return [Math.round(w * Number(values.width || 80) / 100), Math.round(h * Number(values.height || 80) / 100)];
  const scale = Math.min(1, 1920 / w, 1080 / h);
  return [Math.round(w * scale), Math.round(h * scale)];
}
export const VIDEO_IMAGE_WATERMARK_LIMITS = { maxVideoBytes: 512 * 1024 * 1024, maxImageBytes: 25 * 1024 * 1024, maxImageSide: 20_000, maxImagePixels: 20_000_000, maxDurationSeconds: MAX_RENDER_SECONDS } as const;
export type VideoImageWatermarkPosition = 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export function planVideoImageWatermark(frameWidth: number, frameHeight: number, imageWidth: number, imageHeight: number, widthPct: number, position: VideoImageWatermarkPosition) {
  if (![frameWidth, frameHeight, imageWidth, imageHeight].every((value) => Number.isFinite(value) && value > 0)) throw new Error('Video frame and watermark image dimensions must be positive.');
  if (imageWidth > VIDEO_IMAGE_WATERMARK_LIMITS.maxImageSide || imageHeight > VIDEO_IMAGE_WATERMARK_LIMITS.maxImageSide) throw new Error(`Watermark image sides are limited to ${VIDEO_IMAGE_WATERMARK_LIMITS.maxImageSide.toLocaleString()} pixels.`);
  if (imageWidth * imageHeight > VIDEO_IMAGE_WATERMARK_LIMITS.maxImagePixels) throw new Error(`Watermark images are limited to ${VIDEO_IMAGE_WATERMARK_LIMITS.maxImagePixels.toLocaleString()} pixels.`);
  if (!Number.isFinite(widthPct) || widthPct < 5 || widthPct > 80) throw new Error('Watermark width must be between 5% and 80% of the video frame.');
  if (!['center', 'top-left', 'top-right', 'bottom-left', 'bottom-right'].includes(position)) throw new Error('Choose a valid watermark position.');
  const scale = Math.min((frameWidth * widthPct / 100) / imageWidth, (frameHeight * 0.5) / imageHeight);
  const width = imageWidth * scale; const height = imageHeight * scale;
  const marginX = Math.min(24, Math.max(0, (frameWidth - width) / 2)); const marginY = Math.min(24, Math.max(0, (frameHeight - height) / 2));
  const x = position.endsWith('left') ? marginX : position.endsWith('right') ? frameWidth - width - marginX : (frameWidth - width) / 2;
  const y = position.startsWith('top') ? marginY : position.startsWith('bottom') ? frameHeight - height - marginY : (frameHeight - height) / 2;
  return { x, y, width, height };
}
function mimeType(audioOnly = false, format = 'webm') {
  if (typeof MediaRecorder === 'undefined') throw new Error('MediaRecorder is not available in this browser.');
  const candidates = audioOnly ? ['audio/webm;codecs=opus', 'audio/webm'] : format === 'mp4'
    ? ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1.42E01E', 'video/mp4']
    : ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  const selected = candidates.find((candidate) => MediaRecorder.isTypeSupported(candidate));
  if (!selected) throw new Error(format === 'mp4' ? 'MP4 export is not supported by this browser. Choose WebM or try a browser with MP4 MediaRecorder support.' : 'This browser does not support WebM recording with MediaRecorder.');
  return selected;
}
function drawVideoFrame(ctx: CanvasRenderingContext2D, video: HTMLVideoElement, width: number, height: number, op: string, values: Record<string, string>, watermarkImage?: ImageBitmap, progress = 0) {
  ctx.clearRect(0, 0, width, height);
  const sourceX = op === 'videoCrop' ? video.videoWidth * Number(values.x || 0) / 100 : 0;
  const sourceY = op === 'videoCrop' ? video.videoHeight * Number(values.y || 0) / 100 : 0;
  const sourceW = op === 'videoCrop' ? video.videoWidth * Number(values.width || 80) / 100 : video.videoWidth;
  const sourceH = op === 'videoCrop' ? video.videoHeight * Number(values.height || 80) / 100 : video.videoHeight;
  const filter = op === 'videoGrayscale' ? 'grayscale(1)' : op === 'videoSepia' ? 'sepia(1)' : op === 'videoBlur' ? `blur(${clamp(Number(values.amount || 2), 0, 10)}px)` : op === 'videoBrightness' ? `brightness(${clamp(Number(values.amount || 1.2), 0, 3)})` : op === 'videoContrast' ? `contrast(${clamp(Number(values.amount || 1.25), 0, 3)})` : op === 'videoSaturation' ? `saturate(${clamp(Number(values.amount || 1.25), 0, 3)})` : 'none';
  ctx.save(); ctx.filter = filter;
  if (op === 'videoRotate') {
    ctx.translate(width / 2, height / 2); ctx.rotate(Math.PI / 2); ctx.drawImage(video, -video.videoWidth / 2, -video.videoHeight / 2);
  } else if (op === 'videoFlip') {
    ctx.translate(width, 0); ctx.scale(-1, 1); ctx.drawImage(video, 0, 0, width, height);
  } else if (op === 'videoResizeCustom') {
    const output = validateCustomVideoSize(values.width || 640, values.height || 360, values.fit || 'contain');
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, width, height);
    if (output.fit === 'stretch') ctx.drawImage(video, 0, 0, width, height);
    else {
      const scale = Math.min(width / video.videoWidth, height / video.videoHeight);
      const w = video.videoWidth * scale; const h = video.videoHeight * scale;
      ctx.drawImage(video, (width - w) / 2, (height - h) / 2, w, h);
    }
  } else if (op === 'videoTransform') {
    const rotation = validateVideoRotation(video.videoWidth, video.videoHeight, values.degrees || 90);
    const flip = validateVideoFlip(values.flip || 'none');
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, width, height);
    ctx.translate(width / 2, height / 2); ctx.rotate(rotation.radians);
    ctx.scale(flip === 'horizontal' || flip === 'both' ? -1 : 1, flip === 'vertical' || flip === 'both' ? -1 : 1);
    ctx.drawImage(video, -video.videoWidth / 2, -video.videoHeight / 2);
  } else if (op === 'videoPortrait' || op === 'videoSquare') {
    const scale = Math.max(width / video.videoWidth, height / video.videoHeight);
    const sw = width / scale; const sh = height / scale;
    ctx.drawImage(video, (video.videoWidth - sw) / 2, (video.videoHeight - sh) / 2, sw, sh, 0, 0, width, height);
  } else if (op === 'videoCrop') {
    const validW = clamp(sourceW, 1, video.videoWidth - sourceX); const validH = clamp(sourceH, 1, video.videoHeight - sourceY);
    ctx.drawImage(video, sourceX, sourceY, validW, validH, 0, 0, width, height);
  } else if (op === 'videoPanZoom') {
    const value = (key: string, fallback: number) => values[key] === undefined || values[key] === '' ? fallback : Number(values[key]);
    const start = { zoomPct: value('startZoom', 100), xPct: value('startX', 50), yPct: value('startY', 50) };
    const end = { zoomPct: value('endZoom', 150), xPct: value('endX', 50), yPct: value('endY', 50) };
    const crop = calculatePanZoomCrop(video.videoWidth, video.videoHeight, interpolatePanZoom(start, end, progress));
    ctx.drawImage(video, crop.x, crop.y, crop.width, crop.height, 0, 0, width, height);
  } else {
    const scale = Math.min(width / video.videoWidth, height / video.videoHeight);
    const w = video.videoWidth * scale; const h = video.videoHeight * scale;
    ctx.drawImage(video, (width - w) / 2, (height - h) / 2, w, h);
  }
  ctx.restore();
  if (op === 'videoWatermark') {
    const text = (values.text || '').trim();
    if (text) {
      const size = clamp(Number(values.fontSize || 28), 10, 120); const position = values.position || 'bottom-right';
      ctx.font = `700 ${size}px system-ui,Arial,sans-serif`; ctx.textAlign = position.endsWith('left') ? 'left' : position.endsWith('right') ? 'right' : 'center';
      ctx.textBaseline = position.startsWith('top') ? 'top' : 'bottom'; const margin = Math.max(12, size / 2);
      const x = position.endsWith('left') ? margin : position.endsWith('right') ? width - margin : width / 2;
      const y = position.startsWith('top') ? margin : height - margin;
      ctx.lineWidth = Math.max(2, size / 10); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.fillStyle = '#fff'; ctx.strokeText(text, x, y, width - margin * 2); ctx.fillText(text, x, y, width - margin * 2);
    }
  } else if (op === 'videoImageWatermark' && watermarkImage) {
    const position = (values.position || 'bottom-right') as VideoImageWatermarkPosition;
    const placement = planVideoImageWatermark(width, height, watermarkImage.width, watermarkImage.height, Number(values.widthPct || 20), position);
    const opacity = Number(values.opacity ?? 70);
    if (!Number.isFinite(opacity) || opacity < 0 || opacity > 100) throw new Error('Watermark opacity must be between 0% and 100%.');
    ctx.save(); ctx.globalAlpha = opacity / 100; ctx.drawImage(watermarkImage, placement.x, placement.y, placement.width, placement.height); ctx.restore();
  }
}

async function audioTrackFor(video: HTMLVideoElement, gainValue = 1): Promise<{ track?: MediaStreamTrack; close: () => Promise<void> }> {
  if (!('AudioContext' in window)) return { close: async () => undefined };
  const context = new AudioContext();
  try {
    const source = context.createMediaElementSource(video);
    const gain = context.createGain();
    const destination = context.createMediaStreamDestination();
    gain.gain.value = gainValue;
    source.connect(gain); gain.connect(destination);
    await context.resume();
    return { track: destination.stream.getAudioTracks()[0], close: async () => { await context.close().catch(() => undefined); } };
  } catch {
    await context.close().catch(() => undefined);
    return { close: async () => undefined };
  }
}

async function recordSegment(file: File, options: RenderOptions, progress?: (value: number) => void): Promise<Blob> {
  const loaded = await loadVideo(file); const video = loaded.element;
  let audio: { track?: MediaStreamTrack; close: () => Promise<void> } = { close: async () => undefined };
  let recorder: MediaRecorder | undefined;
  let raf = 0;
  try {
    const start = clamp(options.start ?? 0, 0, Math.max(0, video.duration - 0.1));
    const end = clamp(options.end ?? video.duration, start + 0.1, video.duration);
    const speed = options.speed || 1;
    if ((end - start) / speed > MAX_RENDER_SECONDS) throw new Error(`For device memory and processing time, edited clips are limited to ${MAX_RENDER_SECONDS} seconds per export.`);
    if (options.op === 'videoCrop') {
      const x = Number(options.values.x || 0); const y = Number(options.values.y || 0); const w = Number(options.values.width || 80); const h = Number(options.values.height || 80);
      if (x + w > 100 || y + h > 100 || w <= 0 || h <= 0) throw new Error('Video crop rectangle must fit inside the original frame.');
    }
    if (options.op === 'videoPanZoom') {
      const value = (key: string, fallback: number) => options.values[key] === undefined || options.values[key] === '' ? fallback : Number(options.values[key]);
      const start = { zoomPct: value('startZoom', 100), xPct: value('startX', 50), yPct: value('startY', 50) };
      const end = { zoomPct: value('endZoom', 150), xPct: value('endX', 50), yPct: value('endY', 50) };
      validatePanZoomState(start); validatePanZoomState(end);
      calculatePanZoomCrop(video.videoWidth, video.videoHeight, start);
      calculatePanZoomCrop(video.videoWidth, video.videoHeight, end);
    }
    await seekTo(video, start);
    if (options.speed) video.playbackRate = options.speed;
    const audioOnly = !!options.audioOnly;
    if (audioOnly || !options.mute) audio = await audioTrackFor(video, options.volumeGain ?? 1);
    if ((audioOnly || !options.mute) && !audio.track && !options.allowSilent) throw new Error('The browser could not capture an audio track from this video.');
    let context: CanvasRenderingContext2D | undefined;
    let canvasStream: MediaStream | undefined;
    if (!audioOnly) {
      const [width, height] = dimensions(video, options.op, options.values);
      const surface = canvas(width, height); context = surface.ctx; canvasStream = surface.element.captureStream(30);
      if (!options.mute && audio.track) canvasStream.addTrack(audio.track);
      drawVideoFrame(context, video, width, height, options.op, options.values, options.watermarkImage);
    }
    const finalStream = audioOnly ? new MediaStream([audio.track!]) : canvasStream!;
    const selectedMime = mimeType(audioOnly, options.op === 'videoConvert' ? options.values.format || 'webm' : 'webm');
    recorder = new MediaRecorder(finalStream, audioOnly ? { mimeType: selectedMime } : { mimeType: selectedMime, videoBitsPerSecond: options.bitrate || 2_000_000 });
    const chunks: BlobPart[] = [];
    const output = new Promise<Blob>((resolve, reject) => {
      recorder!.addEventListener('dataavailable', (event) => { if (event.data.size) chunks.push(event.data); });
      recorder!.addEventListener('error', () => reject(new Error('The browser failed while recording this clip.')));
      recorder!.addEventListener('stop', () => resolve(new Blob(chunks, { type: selectedMime.split(';')[0] })));
    });
    recorder.start(250);
    try { await video.play(); }
    catch { recorder.stop(); await output.catch(() => undefined); throw new Error('Playback was blocked by the browser. Click the export button again after interacting with the page.'); }
    await new Promise<void>((resolve, reject) => {
      let stopped = false;
      const stop = () => { if (stopped) return; stopped = true; cancelAnimationFrame(raf); video.pause(); if (recorder?.state !== 'inactive') recorder?.stop(); resolve(); };
      const draw = () => {
        if (stopped) return;
        try {
          if (!audioOnly && context && video.readyState >= 2) {
            const [width, height] = dimensions(video, options.op, options.values);
            drawVideoFrame(context, video, width, height, options.op, options.values, options.watermarkImage, (video.currentTime - start) / Math.max(0.1, end - start));
          }
          progress?.(Math.max(0, Math.min(100, Math.round((video.currentTime - start) / Math.max(0.1, end - start) * 100))));
          if (video.currentTime >= end || video.ended) { stop(); return; }
          raf = requestAnimationFrame(draw);
        } catch (error) {
          stopped = true; cancelAnimationFrame(raf); if (recorder?.state !== 'inactive') recorder?.stop(); reject(error);
        }
      };
      video.addEventListener('ended', stop, { once: true });
      raf = requestAnimationFrame(draw);
    });
    const blob = await output;
    if (!blob.size) throw new Error('No video data was recorded. Try a shorter clip or another supported input format.');
    return blob;
  } finally {
    cancelAnimationFrame(raf);
    if (recorder?.state === 'recording') recorder.stop();
    await audio.close(); loaded.cleanup();
  }
}

async function captureFrame(file: File, seconds: number) {
  const loaded = await loadVideo(file);
  try {
    const video = loaded.element;
    await seekTo(video, clamp(seconds, 0, Math.max(0, video.duration - 0.05)));
    const scale = Math.min(1, 1920 / video.videoWidth);
    const { element, ctx } = canvas(video.videoWidth * scale, video.videoHeight * scale);
    ctx.drawImage(video, 0, 0, element.width, element.height);
    return { blob: await canvasPng(element), time: video.currentTime, width: element.width, height: element.height, duration: video.duration, videoWidth: video.videoWidth, videoHeight: video.videoHeight };
  } finally { loaded.cleanup(); }
}

async function mergeClips(files: File[], progress?: (value: number) => void) {
  if (files.length < 2) throw new Error('Choose two video clips to merge.');
  const loaded = await Promise.all(files.slice(0, 2).map(loadVideo));
  const videos = loaded.map((item) => item.element);
  const totalDuration = videos.reduce((sum, video) => sum + video.duration, 0);
  if (totalDuration > MAX_RENDER_SECONDS) { loaded.forEach((item) => item.cleanup()); throw new Error(`Merged video is limited to ${MAX_RENDER_SECONDS} seconds.`); }
  const width = Math.min(1280, Math.max(...videos.map((video) => video.videoWidth)));
  const height = Math.min(720, Math.max(...videos.map((video) => video.videoHeight)));
  const { element, ctx } = canvas(width, height);
  const stream = element.captureStream(30);
  const audioContext = 'AudioContext' in window ? new AudioContext() : null;
  if (audioContext) {
    const destination = audioContext.createMediaStreamDestination();
    for (const video of videos) { try { audioContext.createMediaElementSource(video).connect(destination); } catch { /* an audio track may be absent */ } }
    destination.stream.getAudioTracks().forEach((track) => stream.addTrack(track));
    await audioContext.resume();
  }
  const recorder = new MediaRecorder(stream, { mimeType: mimeType(false), videoBitsPerSecond: 2_000_000 });
  const chunks: BlobPart[] = [];
  const output = new Promise<Blob>((resolve, reject) => {
    recorder.addEventListener('dataavailable', (event) => { if (event.data.size) chunks.push(event.data); });
    recorder.addEventListener('error', () => reject(new Error('Could not record the merged video.')));
    recorder.addEventListener('stop', () => resolve(new Blob(chunks, { type: 'video/webm' })));
  });
  let active = 0; let done = false; let raf = 0;
  const stop = () => { if (done) return; done = true; cancelAnimationFrame(raf); videos.forEach((video) => video.pause()); if (recorder.state !== 'inactive') recorder.stop(); };
  const draw = () => {
    if (done) return;
    const video = videos[active];
    if (video.readyState >= 2) {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, width, height);
      const scale = Math.min(width / video.videoWidth, height / video.videoHeight); const w = video.videoWidth * scale; const h = video.videoHeight * scale;
      ctx.drawImage(video, (width - w) / 2, (height - h) / 2, w, h);
    }
    const currentTotal = videos.slice(0, active).reduce((sum, v) => sum + v.duration, 0) + video.currentTime;
    progress?.(Math.round(currentTotal / totalDuration * 100));
    if (video.ended || video.currentTime >= video.duration - 0.05) {
      video.pause(); active += 1;
      if (active >= videos.length) { stop(); return; }
      videos[active].currentTime = 0; void videos[active].play();
    }
    raf = requestAnimationFrame(draw);
  };
  recorder.start(250);
  try { await videos[0].play(); } catch { stop(); await audioContext?.close(); loaded.forEach((item) => item.cleanup()); throw new Error('Video playback was blocked. Start the export again after clicking the page.'); }
  raf = requestAnimationFrame(draw);
  try { const blob = await output; if (!blob.size) throw new Error('The merged video is empty.'); return blob; }
  finally { loaded.forEach((item) => item.cleanup()); await audioContext?.close().catch(() => undefined); }
}

export async function runVideoTool(tool: SecondTool, files: File[], values: Record<string, string>, progress?: (value: number) => void): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const file = requireFile(files); const stem = fileStem(file); const op = tool.op;
  if (op === 'videoImageWatermark') {
    if (files.length !== 2) throw new Error('Choose exactly one video and one PNG or JPEG logo image.');
    const videoFile = files.find((input) => input.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(input.name));
    const imageFile = files.find((input) => input !== videoFile);
    if (!videoFile || !imageFile || videoFile === imageFile) throw new Error('Choose exactly one video and one PNG or JPEG logo image.');
    if (videoFile.size < 1 || videoFile.size > VIDEO_IMAGE_WATERMARK_LIMITS.maxVideoBytes) throw new Error(`Video input is limited to ${VIDEO_IMAGE_WATERMARK_LIMITS.maxVideoBytes / 1024 / 1024} MiB.`);
    if (imageFile.size < 1 || imageFile.size > VIDEO_IMAGE_WATERMARK_LIMITS.maxImageBytes) throw new Error(`Logo image input is limited to ${VIDEO_IMAGE_WATERMARK_LIMITS.maxImageBytes / 1024 / 1024} MiB.`);
    const extension = imageFile.name.toLowerCase().split('.').pop() ?? '';
    const isSupportedImage = imageFile.type === 'image/png' || imageFile.type === 'image/jpeg' || imageFile.type === 'image/jpg' || ['png', 'jpg', 'jpeg'].includes(extension);
    if (!isSupportedImage) throw new Error('Choose a PNG or JPEG logo image.');
    if (typeof createImageBitmap !== 'function') throw new Error('This browser cannot decode the PNG or JPEG logo image.');
    const watermarkImage = await createImageBitmap(imageFile).catch(() => { throw new Error('The logo image could not be decoded. Choose a valid PNG or JPEG image.'); });
    try {
      planVideoImageWatermark(1280, 720, watermarkImage.width, watermarkImage.height, Number(values.widthPct || 20), (values.position || 'bottom-right') as VideoImageWatermarkPosition);
      const opacity = Number(values.opacity ?? 70);
      if (!Number.isFinite(opacity) || opacity < 0 || opacity > 100) throw new Error('Watermark opacity must be between 0% and 100%.');
      const result = await recordSegment(videoFile, { op, values, start: 0, watermarkImage, allowSilent: true }, progress);
      return {
        files: [{ name: `${fileStem(videoFile)}-logo-watermarked.webm`, blob: result, type: 'video/webm' }],
        summary: 'Added the image logo watermark to the video and exported a WebM copy.',
        detail: `The overlay is composited into each frame. Audio is retained when this browser can capture it; otherwise the export may be silent. Browser codec support varies. Limits: ${VIDEO_IMAGE_WATERMARK_LIMITS.maxVideoBytes / 1024 / 1024} MiB input, ${VIDEO_IMAGE_WATERMARK_LIMITS.maxImageBytes / 1024 / 1024} MiB logo image, ${VIDEO_IMAGE_WATERMARK_LIMITS.maxDurationSeconds} seconds per export and ${VIDEO_IMAGE_WATERMARK_LIMITS.maxImagePixels.toLocaleString()} logo pixels. / تُدمج العلامة المائية في كل إطار. يُحتفظ بالصوت إذا استطاع المتصفح التقاطه؛ وإلا فقد يكون الناتج صامتًا. يختلف دعم الترميز حسب المتصفح. الحدود: ${VIDEO_IMAGE_WATERMARK_LIMITS.maxVideoBytes / 1024 / 1024} ميبيبايت للإدخال، و${VIDEO_IMAGE_WATERMARK_LIMITS.maxImageBytes / 1024 / 1024} ميبيبايت للشعار، و${VIDEO_IMAGE_WATERMARK_LIMITS.maxDurationSeconds} ثانية لكل تصدير، و${VIDEO_IMAGE_WATERMARK_LIMITS.maxImagePixels.toLocaleString()} بكسل للشعار.`,
      };
    } finally { watermarkImage.close(); }
  }
  if (op === 'videoPanZoom') {
    if (file.size < 1 || file.size > 512 * 1024 * 1024) throw new Error('Video input is limited to 512 MiB.');
    const value = (key: string, fallback: number) => values[key] === undefined || values[key] === '' ? fallback : Number(values[key]);
    const startState = { zoomPct: value('startZoom', 100), xPct: value('startX', 50), yPct: value('startY', 50) };
    const endState = { zoomPct: value('endZoom', 150), xPct: value('endX', 50), yPct: value('endY', 50) };
    validatePanZoomState(startState); validatePanZoomState(endState);
    const loaded = await loadVideo(file);
    let duration: number;
    try {
      const video = loaded.element;
      duration = video.duration;
      if (duration > MAX_RENDER_SECONDS) throw new Error(`Pan-and-zoom exports are limited to ${MAX_RENDER_SECONDS} seconds.`);
      if (video.videoWidth * video.videoHeight > 16_000_000) throw new Error('Pan-and-zoom source video is limited to 16 megapixels per frame.');
      calculatePanZoomCrop(video.videoWidth, video.videoHeight, startState);
      calculatePanZoomCrop(video.videoWidth, video.videoHeight, endState);
    } finally { loaded.cleanup(); }
    const result = await recordSegment(file, { op, values, start: 0, end: duration, allowSilent: true }, progress);
    return {
      files: [{ name: `${stem}-pan-zoom.webm`, blob: result, type: 'video/webm' }],
      summary: `Rendered a ${duration.toFixed(1)}s pan-and-zoom WebM from the selected start and end crop positions.`,
      detail: 'Zoom changes smoothly between 100% and 400%; horizontal and vertical pan positions travel from the left/top edge (0%) to the right/bottom edge (100%). Audio is retained when browser capture supports it; otherwise the clip may be silent. Limits: 512 MiB, 180 seconds and 16 megapixels per source frame. Processing is local; browser WebM codec support varies.',
    };
  }
  if (op === 'subtitleShiftResync') return runSubtitleTool(file, values, progress);
  if (op === 'videoExtractFrames') {
    const frames = await extractVideoFrames(file, Number(values.intervalSeconds || 1), Number(values.maxFrames || 30));
    return {
      files: frames.map((frame) => ({ name: frame.name || `${stem}-frame.png`, blob: frame.blob, type: 'image/png' })),
      summary: `Extracted ${frames.length} timestamped PNG frame${frames.length === 1 ? '' : 's'} from the video.`,
      detail: 'Frames are sampled from 0 seconds at the selected interval. Processing is local; maximum 120 frames, 30-minute video, 512 MiB input, 4096 px per side and 64 MiB combined output. / تُلتقط الإطارات بدءًا من الثانية 0 على الفاصل المختار. المعالجة محلية؛ الحد الأقصى 120 إطارًا وفيديو مدته 30 دقيقة وإدخال 512 ميبيبايت و4096 بكسل لكل جانب و64 ميبيبايت لإجمالي الإخراج.',
    };
  }
  if (op === 'videoSceneCuts') {
    const intervalSeconds = Number(values.intervalSeconds || 0.5);
    const threshold = Number(values.threshold || 0.22);
    validateSceneCutRequest(file, intervalSeconds, threshold, VIDEO_SCENE_CUT_LIMITS.maxSamples);
    const loaded = await loadVideo(file);
    try {
      const video = loaded.element;
      const sampleCount = validateSceneCutSampleCount(video.duration, intervalSeconds);
      const sampleSurface = canvas(32, 18);
      try {
        const samples: Array<{ timeSeconds: number; score: number }> = [];
        let previous: Uint8Array | undefined;
        for (let index = 0; index < sampleCount; index += 1) {
          const time = Math.min(video.duration, index * intervalSeconds);
          await seekTo(video, time);
          sampleSurface.ctx.drawImage(video, 0, 0, sampleSurface.element.width, sampleSurface.element.height);
          const pixels = new Uint8Array(sampleSurface.ctx.getImageData(0, 0, sampleSurface.element.width, sampleSurface.element.height).data);
          if (previous) samples.push({ timeSeconds: video.currentTime, score: frameDifference(previous, pixels, 4) });
          previous = pixels;
          progress?.(Math.round((index + 1) / sampleCount * 100));
        }
        const cuts = detectSceneCuts(samples, threshold, Math.max(intervalSeconds, 0.5));
        const csv = sceneCutsCsv(file.name, video.duration, intervalSeconds, threshold, cuts);
        return {
          files: [makeOutput(`${stem}-scene-cuts.csv`, new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'text/csv;charset=utf-8')],
          summary: cuts.length ? `Detected ${cuts.length} likely scene cut${cuts.length === 1 ? '' : 's'}.` : 'No likely scene cuts exceeded the selected threshold.',
          detail: `Compared ${samples.length} low-resolution frame transitions at ${intervalSeconds}s intervals. This is a visual-change heuristic; fades, flashes and camera motion may also be reported. Processing stayed in the browser and is limited to ${VIDEO_SCENE_CUT_LIMITS.maxDurationSeconds / 60} minutes, ${VIDEO_SCENE_CUT_LIMITS.maxSamples} samples and ${VIDEO_SCENE_CUT_LIMITS.maxInputBytes / 1024 / 1024} MiB.`,
        };
      } finally { sampleSurface.element.width = 0; sampleSurface.element.height = 0; }
    } finally { loaded.cleanup(); }
  }
  if (op === 'videoMetadata') {
    const loaded = await loadVideo(file);
    try {
      const video = loaded.element;
      const report = [`File: ${file.name}`, `Type: ${file.type || 'unknown'}`, `Size: ${(file.size / 1024 / 1024).toFixed(2)} MB`, `Duration: ${video.duration.toFixed(2)} seconds`, `Dimensions: ${video.videoWidth} × ${video.videoHeight}px`, `Aspect ratio: ${(video.videoWidth / video.videoHeight).toFixed(4)}`].join('\n');
      return { files: [makeOutput(`${stem}-video-info.txt`, new Blob([report], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')], summary: 'Video metadata report created.', detail: report };
    } finally { loaded.cleanup(); }
  }
  if (op === 'videoThumbnail') {
    const frame = await captureFrame(file, Number(values.time || 0));
    return { files: [{ name: `${stem}-thumbnail.png`, blob: frame.blob, type: 'image/png' }], summary: `Captured frame at ${frame.time.toFixed(2)}s (${frame.width}×${frame.height}px).` };
  }
  if (op === 'videoContact') {
    const count = clamp(Math.floor(Number(values.frames || 6)), 2, 20);
    const loaded = await loadVideo(file);
    try {
      const video = loaded.element; const columns = Math.min(4, count); const thumbW = 320; const thumbH = Math.round(thumbW * video.videoHeight / video.videoWidth); const labelH = 28; const gap = 12;
      const rows = Math.ceil(count / columns); const { element, ctx } = canvas(gap + columns * (thumbW + gap), gap + rows * (thumbH + labelH + gap));
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, element.width, element.height);
      for (let i = 0; i < count; i += 1) {
        const time = video.duration * (count === 1 ? 0 : i / (count - 1)); await seekTo(video, time);
        const x = gap + (i % columns) * (thumbW + gap); const y = gap + Math.floor(i / columns) * (thumbH + labelH + gap);
        ctx.drawImage(video, x, y, thumbW, thumbH); ctx.fillStyle = '#fff'; ctx.font = '13px system-ui,Arial'; ctx.textAlign = 'left'; ctx.fillText(`${video.currentTime.toFixed(1)}s`, x, y + thumbH + 18);
        progress?.(Math.round((i + 1) / count * 100));
      }
      return { files: [{ name: `${stem}-contact-sheet.png`, blob: await canvasPng(element), type: 'image/png' }], summary: `Created a ${count}-frame preview sheet.` };
    } finally { loaded.cleanup(); }
  }
  if (op === 'videoMerge') {
    const blob = await mergeClips(files.slice(0, 2), progress);
    return { files: [{ name: 'bmo-merged-video.webm', blob, type: 'video/webm' }], summary: 'Two clips merged in sequence. Output is WebM and processing ran locally.' };
  }
  if (op === 'videoSplit') {
    const loaded = await loadVideo(file); const duration = loaded.element.duration; loaded.cleanup();
    const splitAt = Number(values.splitAt || 5);
    if (splitAt <= 0 || splitAt >= duration) throw new Error(`Choose a split point between 0 and ${duration.toFixed(1)} seconds.`);
    if (duration > MAX_RENDER_SECONDS) throw new Error(`For device memory, the source clip must be no longer than ${MAX_RENDER_SECONDS} seconds.`);
    const a = await recordSegment(file, { op: 'videoConvert', values: {}, start: 0, end: splitAt }, (value) => progress?.(Math.round(value / 2)));
    const b = await recordSegment(file, { op: 'videoConvert', values: {}, start: splitAt, end: duration }, (value) => progress?.(50 + Math.round(value / 2)));
    return { files: [{ name: `${stem}-part-1.webm`, blob: a, type: 'video/webm' }, { name: `${stem}-part-2.webm`, blob: b, type: 'video/webm' }], summary: `Video split at ${splitAt}s into two WebM clips.` };
  }
  const loaded = await loadVideo(file); const duration = loaded.element.duration; loaded.cleanup();
  const start = op === 'videoTrim' || op === 'videoAudio' ? Number(values.start || 0) : 0;
  const end = op === 'videoTrim' || op === 'videoAudio' ? Number(values.end || duration) : duration;
  if (start < 0 || end <= start || end > duration + 0.05) throw new Error(`Use start and end times within this video (0–${duration.toFixed(1)} seconds).`);
  const speed = op === 'videoSpeed' ? Number(values.speed || 1.5) : undefined;
  const bitrate = op === 'videoCompress' ? (values.quality === 'medium' ? 1_500_000 : 550_000) : undefined;
  const volumeGain = op === 'videoVolume' ? videoVolumeGain(values.percent || 100) : undefined;
  const result = await recordSegment(file, { op, values, start, end, speed, mute: op === 'videoMute', audioOnly: op === 'videoAudio', bitrate, volumeGain }, progress);
  const audioOnly = op === 'videoAudio';
  const suffix = op.replace(/^video/, '').replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replace(/^-/, '').toLowerCase();
  const outputType = audioOnly ? 'audio/webm' : result.type.split(';')[0] || 'video/webm';
  const extension = outputType === 'video/mp4' ? 'mp4' : 'webm';
  const summary = audioOnly ? 'Audio track extracted as WebM audio.' : op === 'videoVolume' ? `Adjusted video audio to ${values.percent || 100}% and recorded a local WebM copy.` : op === 'videoConvert'
    ? `Video re-encoded as ${outputType === 'video/mp4' ? 'MP4' : 'WebM'} using this browser's supported media codecs.`
    : 'Edited clip recorded as WebM. Rendering takes approximately the clip duration.';
  return { files: [{ name: `${stem}-${suffix}.${extension}`, blob: result, type: outputType }], summary };
}
