import { fileStem, finite, makeOutput, requireFile, type RunResult } from '../second-tools/common';
import { normalizeAudioFileToWav } from '../linear-peak-normalizer-browser';
import { analyzeAudioChannels, applyAudioGain, createWaveformSvg, findSilenceRegions, mixAudioToMono, removeSilenceFromChannels, reverseAudioChannels, splitStereoAudio } from '../audio-channel-tools';

const MAX_INPUT_BYTES = 100 * 1024 * 1024;
const MAX_DECODED_FRAMES = 120 * 60 * 60 * 48_000;
const MAX_DURATION_SECONDS = 60 * 60;
const MAX_MERGE_FILES = 8;
const MAX_MERGE_TOTAL_BYTES = 100 * 1024 * 1024;
const MAX_MERGE_PCM_BYTES = 96 * 1024 * 1024;
const WAV_MIME = 'audio/wav';
const AUDIO_OPERATIONS = ['mp3ToWav', 'audioCutter', 'audioFade', 'audioCompressor', 'audioNoiseFilter', 'audioPeakNormalize', 'audioToMono', 'audioSplitStereo', 'audioSilenceReport', 'audioInfoStatistics', 'audioWaveform', 'audioVolumeAdjust', 'audioMerge', 'audioReverse', 'audioSpeedChange', 'audioSilenceRemove'];

type AudioTool = { id: string; op: string };
type Progress = (n: number) => void;

type AudioBufferLike = {
  readonly numberOfChannels: number;
  readonly length: number;
  readonly sampleRate: number;
  readonly duration: number;
  getChannelData(channel: number): Float32Array;
};

const report = (progress: Progress | undefined, value: number) => progress?.(Math.max(0, Math.min(100, Math.round(value))));

function getAudioContextConstructor(): typeof AudioContext {
  const root = globalThis as typeof globalThis & { webkitAudioContext?: typeof AudioContext };
  const Constructor = root.AudioContext ?? root.webkitAudioContext;
  if (!Constructor) throw new Error('This browser does not support Web Audio decoding.');
  return Constructor;
}

function getOfflineContextConstructor(): typeof OfflineAudioContext {
  const root = globalThis as typeof globalThis & { webkitOfflineAudioContext?: typeof OfflineAudioContext };
  const Constructor = root.OfflineAudioContext ?? root.webkitOfflineAudioContext;
  if (!Constructor) throw new Error('This browser does not support offline audio processing.');
  return Constructor;
}

function validateAudioBuffer(buffer: AudioBufferLike) {
  if (buffer.numberOfChannels < 1 || buffer.numberOfChannels > 2) {
    throw new Error('Only mono and stereo audio are supported.');
  }
  if (!Number.isFinite(buffer.sampleRate) || buffer.sampleRate < 8_000 || buffer.sampleRate > 192_000) {
    throw new Error('The audio sample rate is outside the supported range (8–192 kHz).');
  }
  if (buffer.length < 1 || buffer.length > MAX_DECODED_FRAMES) {
    throw new Error('The decoded audio is too large. Use a file shorter than 60 minutes.');
  }
  if (!Number.isFinite(buffer.duration) || buffer.duration > MAX_DURATION_SECONDS) {
    throw new Error('The audio is too long. The maximum supported duration is 60 minutes.');
  }
}

function readNumber(values: Record<string, string>, keys: string[], fallback: number, label: string) {
  const raw = keys.map((key) => values[key]).find((value) => value !== undefined && value.trim() !== '');
  return finite(raw, fallback, label);
}

/** Encode mono or stereo floating-point PCM samples as a 16-bit little-endian WAV. */
export function encodeWav(samples: Float32Array | readonly Float32Array[], sampleRate: number): Uint8Array {
  const channels = Array.isArray(samples) ? samples : [samples];
  if (channels.length < 1 || channels.length > 2) throw new Error('WAV output must be mono or stereo.');
  if (!Number.isInteger(sampleRate) || sampleRate < 8_000 || sampleRate > 192_000) {
    throw new Error('WAV sample rate must be an integer from 8–192 kHz.');
  }
  const frames = channels[0].length;
  if (!frames || channels.some((channel) => channel.length !== frames)) throw new Error('WAV channel lengths must match.');
  const dataBytes = frames * channels.length * 2;
  const view = new DataView(new ArrayBuffer(44 + dataBytes));
  const text = (offset: number, value: string) => [...value].forEach((char, index) => view.setUint8(offset + index, char.charCodeAt(0)));
  text(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  text(8, 'WAVE');
  text(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels.length, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels.length * 2, true);
  view.setUint16(32, channels.length * 2, true);
  view.setUint16(34, 16, true);
  text(36, 'data');
  view.setUint32(40, dataBytes, true);
  let offset = 44;
  for (let frame = 0; frame < frames; frame += 1) {
    for (const channel of channels) {
      const sample = Math.max(-1, Math.min(1, channel[frame] ?? 0));
      view.setInt16(offset, sample < 0 ? Math.round(sample * 0x8000) : Math.round(sample * 0x7fff), true);
      offset += 2;
    }
  }
  return new Uint8Array(view.buffer);
}

/** Apply non-overlapping linear fades to copies of mono or stereo PCM channels. */
export function applyAudioFades(channels: readonly Float32Array[], sampleRate: number, fadeInSeconds: number, fadeOutSeconds: number): Float32Array[] {
  if (channels.length < 1 || channels.length > 2) throw new Error('Audio fades support mono or stereo input.');
  if (!Number.isInteger(sampleRate) || sampleRate < 8_000 || sampleRate > 192_000) throw new Error('Audio fade sample rate must be from 8–192 kHz.');
  if (![fadeInSeconds, fadeOutSeconds].every((value) => Number.isFinite(value) && value >= 0)) throw new Error('Fade durations must be finite and non-negative.');
  const frames = channels[0].length;
  if (!frames || channels.some((channel) => channel.length !== frames)) throw new Error('Audio fade channels must have the same non-empty length.');
  const fadeInFrames = Math.round(fadeInSeconds * sampleRate);
  const fadeOutFrames = Math.round(fadeOutSeconds * sampleRate);
  if (fadeInFrames + fadeOutFrames > frames) throw new Error('Combined fade durations cannot be longer than the audio.');
  const output = channels.map((channel) => channel.slice());
  for (let frame = 0; frame < frames; frame += 1) {
    let gain = 1;
    if (fadeInFrames > 0 && frame < fadeInFrames) gain = Math.min(gain, fadeInFrames === 1 ? 0 : frame / (fadeInFrames - 1));
    const fadeOutStart = frames - fadeOutFrames;
    if (fadeOutFrames > 0 && frame >= fadeOutStart) gain = Math.min(gain, fadeOutFrames === 1 ? 0 : (frames - 1 - frame) / (fadeOutFrames - 1));
    for (const channel of output) {
      if (!Number.isFinite(channel[frame])) throw new Error('Audio contains a non-finite sample.');
      channel[frame] *= gain;
    }
  }
  return output;
}

async function decode(file: File, progress: Progress | undefined): Promise<AudioBufferLike> {
  if (file.size > MAX_INPUT_BYTES) throw new Error('Audio files are limited to 100 MB.');
  report(progress, 5);
  const context = new (getAudioContextConstructor())();
  try {
    const buffer = await context.decodeAudioData(await file.arrayBuffer());
    validateAudioBuffer(buffer);
    report(progress, 35);
    return buffer;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'The audio could not be decoded.';
    throw new Error(`Could not decode audio: ${message}`);
  } finally {
    await context.close().catch(() => undefined);
  }
}

function wavResult(file: File, buffer: AudioBufferLike, suffix: string): RunResult {
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
  const wav = encodeWav(channels, buffer.sampleRate);
  return {
    files: [makeOutput(`${fileStem(file)}${suffix}.wav`, wav, WAV_MIME)],
    summary: 'PCM WAV audio is ready for download.',
  };
}

function channelsFromBuffer(buffer: AudioBufferLike): Float32Array[] {
  return Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
}

function jsonAudioResult(name: string, data: unknown, summary: string, detail: string): RunResult {
  return { files: [makeOutput(name, new Blob([`${JSON.stringify(data, null, 2)}\n`], { type: 'application/json;charset=utf-8' }), 'application/json;charset=utf-8')], summary, detail };
}

async function renderWithNode(source: AudioBufferLike, values: Record<string, string>, mode: 'compress' | 'filter', progress: Progress | undefined): Promise<AudioBufferLike> {
  const Constructor = getOfflineContextConstructor();
  const context = new Constructor(source.numberOfChannels, source.length, source.sampleRate);
  const input = context.createBufferSource();
  input.buffer = source as AudioBuffer;
  let node: DynamicsCompressorNode | BiquadFilterNode;
  if (mode === 'compress') {
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = readNumber(values, ['threshold', 'thresholdDb'], -24, 'Threshold');
    compressor.knee.value = readNumber(values, ['knee', 'kneeDb'], 30, 'Knee');
    compressor.ratio.value = readNumber(values, ['ratio'], 12, 'Ratio');
    compressor.attack.value = readNumber(values, ['attack'], 0.003, 'Attack');
    compressor.release.value = readNumber(values, ['release'], 0.25, 'Release');
    if (compressor.threshold.value < -100 || compressor.threshold.value > 0 || compressor.knee.value < 0 || compressor.knee.value > 40 || compressor.ratio.value < 1 || compressor.ratio.value > 20 || compressor.attack.value < 0 || compressor.attack.value > 1 || compressor.release.value < 0 || compressor.release.value > 1) {
      throw new Error('Compression settings are out of range.');
    }
    node = compressor;
  } else {
    const filter = context.createBiquadFilter();
    const lowCut = readNumber(values, ['lowCut', 'highpass'], 80, 'Low cut');
    const highCut = readNumber(values, ['highCut', 'lowpass'], Math.min(16_000, source.sampleRate / 2 - 1), 'High cut');
    if (lowCut < 0 || highCut <= lowCut || highCut >= source.sampleRate / 2) throw new Error('Filter cutoffs must be valid and low cut must be below high cut.');
    filter.type = 'highpass';
    filter.frequency.value = lowCut;
    filter.Q.value = 0.707;
    const lowPass = context.createBiquadFilter();
    lowPass.type = 'lowpass';
    lowPass.frequency.value = highCut;
    lowPass.Q.value = 0.707;
    input.connect(filter).connect(lowPass).connect(context.destination);
    input.start();
    report(progress, 50);
    const rendered = await context.startRendering();
    report(progress, 82);
    return rendered;
  }
  input.connect(node).connect(context.destination);
  input.start();
  report(progress, 50);
  const rendered = await context.startRendering();
  report(progress, 82);
  return rendered;
}

export async function runNextAudioTool(tool: AudioTool, files: File[], values: Record<string, string>, progress?: Progress): Promise<RunResult> {
  const op = tool.op || tool.id;
  if (!AUDIO_OPERATIONS.includes(op)) {
    throw new Error(`Unsupported audio operation: ${op}`);
  }
  if (op === 'audioMerge') {
    if (files.length < 2 || files.length > MAX_MERGE_FILES) throw new Error(`Choose 2–${MAX_MERGE_FILES} audio files.`);
    if (files.some((file) => file.size > MAX_INPUT_BYTES) || files.reduce((sum, file) => sum + file.size, 0) > MAX_MERGE_TOTAL_BYTES) throw new Error('Audio merge is limited to 100 MiB total and 100 MiB per file.');
    let totalFrames = 0; let totalPcmBytes = 0; let sampleRate = 0; let channelCount = 0;
    const decoded: Array<{ file: File; buffer: AudioBufferLike }> = [];
    for (let index = 0; index < files.length; index += 1) {
      const buffer = await decode(files[index], (value) => report(progress, Math.round((index + value / 100) * 90 / files.length)));
      if (!decoded.length) { sampleRate = buffer.sampleRate; channelCount = buffer.numberOfChannels; }
      if (buffer.sampleRate !== sampleRate || buffer.numberOfChannels !== channelCount) throw new Error('All merge inputs must use the same sample rate and channel count; convert them first if needed.');
      totalFrames += buffer.length;
      totalPcmBytes += buffer.length * buffer.numberOfChannels * Float32Array.BYTES_PER_ELEMENT;
      if (totalFrames > MAX_DECODED_FRAMES || totalFrames / sampleRate > MAX_DURATION_SECONDS || totalPcmBytes > MAX_MERGE_PCM_BYTES) throw new Error('Merged decoded audio exceeds the 60-minute duration or 96 MiB PCM working limit.');
      decoded.push({ file: files[index], buffer });
    }
    const outputChannels = Array.from({ length: channelCount }, () => new Float32Array(totalFrames));
    let cursor = 0;
    for (const item of decoded) {
      for (let channel = 0; channel < channelCount; channel += 1) outputChannels[channel].set(item.buffer.getChannelData(channel), cursor);
      cursor += item.buffer.length;
    }
    report(progress, 95);
    return {
      files: [makeOutput(`${fileStem(files[0])}-merged.wav`, encodeWav(outputChannels, sampleRate), WAV_MIME)],
      summary: `Merged ${files.length} audio files in their selected order.`,
      detail: `Inputs must share a ${sampleRate} Hz sample rate and ${channelCount}-channel layout. Limits: ${MAX_MERGE_FILES} files, 100 MiB total input, 60 minutes combined duration and 96 MiB decoded PCM. Output is 16-bit PCM WAV; processing stays in this browser.`,
    };
  }
  const file = requireFile(files);
  if (op === 'audioPeakNormalize') {
    const targetDbFs = readNumber(values, ['targetDbFs'], -1, 'Target peak');
    report(progress, 10);
    const { blob, result } = await normalizeAudioFileToWav(file, { targetDbFs });
    report(progress, 95);
    const peak = result.silent ? 'The input is silent; gain was left unchanged.' : `Measured input peak: ${result.peakBeforeDbFs.toFixed(2)} dBFS; applied gain: ${result.gainDb.toFixed(2)} dB.`;
    return { files: [{ name: `${fileStem(file)}-peak-normalized.wav`, blob, type: WAV_MIME }], summary: result.silent ? 'Silent audio exported as PCM WAV.' : `Linear peak normalized to ${targetDbFs} dBFS.`, detail: `${peak} This is peak normalization, not LUFS normalization.` };
  }
  const buffer = await decode(file, progress);
  if (op === 'audioInfoStatistics') {
    const channels = channelsFromBuffer(buffer); const statistics = analyzeAudioChannels(channels);
    return jsonAudioResult(`${fileStem(file)}-audio-report.json`, {
      source: { name: file.name, sizeBytes: file.size, declaredMimeType: file.type || 'unknown' },
      decodedMetadata: { durationSeconds: buffer.duration, sampleRateHz: buffer.sampleRate, channelCount: buffer.numberOfChannels, frameCount: buffer.length, sampleFormat: 'browser-decoded Float32 PCM' },
      channelStatistics: statistics.map((item, index) => ({ channel: index + 1, peakAmplitude: item.peak, peakDbFs: Number.isFinite(item.peakDbFs) ? Number(item.peakDbFs.toFixed(2)) : null, sampledRms: Number(item.sampledRms.toFixed(6)), sampledRmsDbFs: Number.isFinite(item.sampledRmsDbFs) ? Number(item.sampledRmsDbFs.toFixed(2)) : null, sampledFrames: item.sampledFrames, sampleStride: item.sampleStride })),
      metadataNote: 'This reports browser decode metadata and sampled PCM levels, not embedded ID3 tags or original codec/container properties.',
    }, 'Audio metadata and sampled level report is ready.', 'Peak and RMS are estimated from at most 1,000,000 evenly spaced sample positions per channel; a narrow peak between samples can be missed. Browser decoding does not inspect embedded tags or preserve original codec/container details.');
  }
  if (op === 'audioWaveform') {
    const channels = channelsFromBuffer(buffer); const height = buffer.numberOfChannels === 2 ? 480 : 320;
    const svg = createWaveformSvg(channels, 1_600, height);
    report(progress, 95);
    return { files: [makeOutput(`${fileStem(file)}-waveform.svg`, new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'image/svg+xml;charset=utf-8')], summary: `Created a ${buffer.numberOfChannels === 2 ? 'stereo' : 'mono'} waveform preview as SVG.`, detail: `The envelope shows minimum and maximum sample amplitude within each horizontal pixel column. It is a visual overview, not a spectrogram or frequency analysis. Input limit: 100 MiB and 60 minutes; output is a 1,600 px SVG generated locally.` };
  }
  if (op === 'audioVolumeAdjust') {
    const gainDb = readNumber(values, ['gainDb'], 0, 'Gain');
    const adjusted = applyAudioGain(channelsFromBuffer(buffer), gainDb);
    report(progress, 95);
    const clipNote = adjusted.clippedSampleCount ? `${adjusted.clippedSampleCount.toLocaleString()} sample${adjusted.clippedSampleCount === 1 ? '' : 's'} were clipped.` : 'No samples were clipped.';
    return { files: [makeOutput(`${fileStem(file)}-volume-adjusted.wav`, encodeWav(adjusted.channels, buffer.sampleRate), WAV_MIME)], summary: `Applied ${gainDb >= 0 ? '+' : ''}${gainDb} dB gain. ${clipNote}`, detail: `Gain factor: ${adjusted.gainFactor.toFixed(4)}. Values above full scale are hard-clipped and may distort. Output is 16-bit PCM WAV at ${buffer.sampleRate} Hz; input limit: 100 MiB and 60 minutes.` };
  }
  if (op === 'audioReverse') {
    const reversed = reverseAudioChannels(channelsFromBuffer(buffer));
    report(progress, 95);
    return { files: [makeOutput(`${fileStem(file)}-reversed.wav`, encodeWav(reversed, buffer.sampleRate), WAV_MIME)], summary: 'Reversed the audio from end to beginning.', detail: `Reverses samples within each of the ${buffer.numberOfChannels} channel${buffer.numberOfChannels === 1 ? '' : 's'} without changing sample rate or duration. Output is 16-bit PCM WAV; input limit: 100 MiB and 60 minutes.` };
  }
  if (op === 'audioSpeedChange') {
    const speed = readNumber(values, ['speed'], 1, 'Playback speed');
    if (speed < 0.5 || speed > 2) throw new Error('Playback speed must be from 0.5× to 2×.');
    const outputRate = Math.round(buffer.sampleRate * speed);
    const outputDuration = buffer.length / outputRate;
    if (outputRate < 8_000 || outputRate > 192_000) throw new Error(`This speed would create a sample rate of ${outputRate} Hz, outside the supported 8–192 kHz range.`);
    if (outputDuration > MAX_DURATION_SECONDS) throw new Error('The adjusted audio would exceed the 60-minute duration limit.');
    report(progress, 95);
    return { files: [makeOutput(`${fileStem(file)}-${speed}x-speed.wav`, encodeWav(channelsFromBuffer(buffer), outputRate), WAV_MIME)], summary: `Changed playback speed to ${speed}×.`, detail: `This changes pitch as well as speed by altering the WAV sample rate; it does not preserve pitch. Output sample rate: ${outputRate} Hz; duration: ${outputDuration.toFixed(3)} seconds. Output is 16-bit PCM WAV.` };
  }
  if (op === 'audioSilenceRemove') {
    const channels = channelsFromBuffer(buffer);
    const thresholdDbFs = readNumber(values, ['thresholdDbFs'], -40, 'Quiet threshold');
    const minimumDurationSeconds = readNumber(values, ['minimumDurationSeconds'], 0.5, 'Minimum quiet duration');
    const regions = findSilenceRegions(channels, buffer.sampleRate, thresholdDbFs, minimumDurationSeconds);
    const result = removeSilenceFromChannels(channels, buffer.sampleRate, regions);
    report(progress, 95);
    const removedSeconds = result.removedFrames / buffer.sampleRate;
    return { files: [makeOutput(`${fileStem(file)}-silence-removed.wav`, encodeWav(result.channels, buffer.sampleRate), WAV_MIME)], summary: `Removed ${regions.length} low-level region${regions.length === 1 ? '' : 's'} (${removedSeconds.toFixed(3)} seconds).`, detail: `Detects RMS levels at or below ${thresholdDbFs} dBFS in 100 ms windows and removes regions at least ${minimumDurationSeconds} seconds long. Boundaries are approximate to 100 ms; 5 ms fades are applied at cut edges. Low-level wanted audio can be removed, so listen to the output. Input limit: 100 MiB and 60 minutes.` };
  }
  if (op === 'mp3ToWav') {
    report(progress, 90);
    return wavResult(file, buffer, '-converted');
  }
  if (op === 'audioCutter') {
    const start = readNumber(values, ['start', 'startSeconds'], 0, 'Start time');
    const end = readNumber(values, ['end', 'endSeconds'], buffer.duration, 'End time');
    if (start < 0 || end <= start || end > buffer.duration) throw new Error(`Start and end must satisfy 0 ≤ start < end ≤ ${buffer.duration.toFixed(3)} seconds.`);
    const startFrame = Math.floor(start * buffer.sampleRate);
    const endFrame = Math.min(buffer.length, Math.ceil(end * buffer.sampleRate));
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel).slice(startFrame, endFrame));
    report(progress, 90);
    return { files: [makeOutput(`${fileStem(file)}-cut.wav`, encodeWav(channels, buffer.sampleRate), WAV_MIME)], summary: 'The selected audio segment is ready as a PCM WAV.' };
  }
  if (op === 'audioFade') {
    const fadeIn = readNumber(values, ['fadeIn'], 0.5, 'Fade in');
    const fadeOut = readNumber(values, ['fadeOut'], 0.5, 'Fade out');
    if (fadeIn < 0 || fadeOut < 0 || fadeIn + fadeOut > buffer.duration + 1 / buffer.sampleRate) throw new Error('Fade durations must be non-negative and cannot overlap beyond the audio duration.');
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
    const faded = applyAudioFades(channels, buffer.sampleRate, fadeIn, fadeOut);
    report(progress, 90);
    return {
      files: [makeOutput(`${fileStem(file)}-faded.wav`, encodeWav(faded, buffer.sampleRate), WAV_MIME)],
      summary: `Applied a ${fadeIn}s fade-in and ${fadeOut}s fade-out; exported PCM WAV.`,
      detail: 'Linear amplitude envelopes are applied to decoded mono or stereo samples; the source is not modified. Output is 16-bit PCM WAV and remains local to this browser.',
    };
  }
  if (op === 'audioToMono') {
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
    const mono = mixAudioToMono(channels);
    report(progress, 90);
    return {
      files: [makeOutput(`${fileStem(file)}-mono.wav`, encodeWav(mono, buffer.sampleRate), WAV_MIME)],
      summary: buffer.numberOfChannels === 1 ? 'Copied the mono audio to a PCM WAV file.' : 'Mixed the stereo channels to mono and exported PCM WAV.',
      detail: 'Stereo channels are averaged sample by sample. Opposite-phase audio can partially cancel. Output is 16-bit PCM WAV and the source remains unchanged.',
    };
  }
  if (op === 'audioSplitStereo') {
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
    const [left, right] = splitStereoAudio(channels);
    report(progress, 90);
    return {
      files: [
        makeOutput(`${fileStem(file)}-left.wav`, encodeWav(left, buffer.sampleRate), WAV_MIME),
        makeOutput(`${fileStem(file)}-right.wav`, encodeWav(right, buffer.sampleRate), WAV_MIME),
      ],
      summary: 'Split the stereo audio into left and right mono WAV files.',
      detail: 'Each channel is exported independently as 16-bit PCM WAV at the decoded source sample rate. Choose a stereo source with exactly two channels.',
    };
  }
  if (op === 'audioSilenceReport') {
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
    const thresholdDbFs = readNumber(values, ['thresholdDbFs'], -40, 'Silence threshold');
    const minimumDurationSeconds = readNumber(values, ['minimumDurationSeconds'], 0.3, 'Minimum silence duration');
    const regions = findSilenceRegions(channels, buffer.sampleRate, thresholdDbFs, minimumDurationSeconds);
    const reportData = {
      source: file.name,
      durationSeconds: Math.round(buffer.duration * 1000) / 1000,
      sampleRate: buffer.sampleRate,
      channels: buffer.numberOfChannels,
      thresholdDbFs,
      minimumDurationSeconds,
      analysisWindowSeconds: 0.1,
      timingNote: 'Region edges are approximate to the 100 ms analysis window; low-level audio may be classified as silence.',
      regions,
    };
    const json = JSON.stringify(reportData, null, 2);
    const csv = ['start_seconds,end_seconds,duration_seconds,quietest_window_dbfs', ...regions.map((region) => `${region.startSeconds},${region.endSeconds},${region.durationSeconds},${Number.isFinite(region.quietestWindowDbFs) ? region.quietestWindowDbFs : ''}`)].join('\r\n');
    report(progress, 90);
    return {
      files: [
        makeOutput(`${fileStem(file)}-silence-report.json`, new Blob([json], { type: 'application/json;charset=utf-8' }), 'application/json;charset=utf-8'),
        makeOutput(`${fileStem(file)}-silence-report.csv`, new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'text/csv;charset=utf-8'),
      ],
      summary: `${regions.length} low-level audio region${regions.length === 1 ? '' : 's'} found.`,
      detail: `Scans mono or stereo audio in 100 ms RMS windows at a ${thresholdDbFs} dBFS threshold; reports regions at least ${minimumDurationSeconds} seconds long. Boundaries are approximate to one window and this is a review aid, not automatic editing.`,
    };
  }
  const rendered = await renderWithNode(buffer, values, op === 'audioCompressor' ? 'compress' : 'filter', progress);
  report(progress, 95);
  return wavResult(file, rendered, op === 'audioCompressor' ? '-compressed' : '-filtered');
}
