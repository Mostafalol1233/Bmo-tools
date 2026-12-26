import { useEffect, useRef, useState } from 'react';
import { Camera, Download, RotateCcw, Square, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export const MAX_RECORDING_MS = 60_000;
export const MAX_RECORDING_BYTES = 100 * 1024 * 1024;
const WEBM_TYPES = ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm'];
type Phase = 'idle' | 'requesting' | 'recording' | 'finalizing' | 'done';
type Language = 'ar' | 'en';

type Copy = {
  title: string; intro: string; start: string; stop: string; newTake: string; download: string;
  elapsed: string; privateNote: string; browserNote: string; unsupported: string; denied: string;
  noDevice: string; failed: string; finishing: string; ready: string; recording: string;
  memory: string; permissionBusy: string;
};

const copy: Record<Language, Copy> = {
  en: {
    title: 'Record video and audio',
    intro: 'Allow camera and microphone access when asked, then record a short local clip.',
    start: 'Start recording', stop: 'Stop recording', newTake: 'New recording', download: 'Download recording',
    elapsed: 'Elapsed time', privateNote: 'Recording stays in this browser and is not uploaded. Camera and microphone tracks stop when recording ends or this tool closes.',
    browserNote: 'Requires HTTPS (or localhost), camera/microphone permission, getUserMedia, and MediaRecorder with WebM support. The target is 1280×720 but the device may choose another resolution. Output is WebM, not MP4.',
    unsupported: 'This browser cannot record camera and microphone video as WebM.',
    denied: 'Camera or microphone permission was denied. Allow both permissions in your browser and try again.',
    noDevice: 'No camera or microphone was found, or a device is unavailable.',
    failed: 'Recording could not be started or completed. Check your devices and try again.',
    finishing: 'Preparing your recording…', ready: 'Recording is ready. Preview it or download the local WebM file.',
    recording: 'Recording', memory: 'The recording exceeded the 100 MiB memory limit.', permissionBusy: 'Waiting for camera and microphone permission…',
  },
  ar: {
    title: 'تسجيل الفيديو والصوت',
    intro: 'اسمح باستخدام الكاميرا والميكروفون عند الطلب، ثم سجّل مقطعًا قصيرًا محليًا.',
    start: 'بدء التسجيل', stop: 'إيقاف التسجيل', newTake: 'تسجيل جديد', download: 'تنزيل التسجيل',
    elapsed: 'الوقت المنقضي', privateNote: 'يبقى التسجيل داخل هذا المتصفح ولا يُرفع. تتوقف مسارات الكاميرا والميكروفون عند انتهاء التسجيل أو إغلاق الأداة.',
    browserNote: 'يتطلب HTTPS (أو localhost)، وإذن الكاميرا والميكروفون، ودعم getUserMedia وMediaRecorder مع WebM. الدقة المستهدفة 1280×720 لكن قد يختار الجهاز دقة أخرى. الناتج WebM وليس MP4.',
    unsupported: 'لا يستطيع هذا المتصفح تسجيل فيديو الكاميرا والميكروفون بصيغة WebM.',
    denied: 'رُفض إذن الكاميرا أو الميكروفون. اسمح بالإذنين في المتصفح ثم حاول مرة أخرى.',
    noDevice: 'لم تُعثر على كاميرا أو ميكروفون، أو أن أحد الجهازين غير متاح.',
    failed: 'تعذر بدء التسجيل أو إكماله. تحقق من الأجهزة ثم حاول مرة أخرى.',
    finishing: 'جارٍ تجهيز التسجيل…', ready: 'التسجيل جاهز. عاينه أو نزّل ملف WebM المحلي.',
    recording: 'جارٍ التسجيل', memory: 'تجاوز التسجيل حد الذاكرة البالغ 100 ميبيبايت.', permissionBusy: 'بانتظار إذن الكاميرا والميكروفون…',
  },
};

export function selectWebmMimeType(mediaRecorder: Pick<typeof MediaRecorder, 'isTypeSupported'> | undefined = typeof MediaRecorder === 'undefined' ? undefined : MediaRecorder): string | undefined {
  return WEBM_TYPES.find((type) => mediaRecorder?.isTypeSupported(type));
}

export function classifyMediaError(cause: unknown, language: Language): string {
  const t = copy[language];
  const name = cause instanceof DOMException ? cause.name : (cause as { name?: string } | null)?.name;
  if (name === 'NotAllowedError' || name === 'SecurityError') return t.denied;
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') return t.noDevice;
  return t.failed;
}

export function stopMediaStreamTracks(stream: MediaStream | null | undefined): void {
  stream?.getTracks().forEach((track) => track.stop());
}

export function revokeObjectUrl(url: string): void {
  if (url) URL.revokeObjectURL(url);
}

export function formatWebcamDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60).toString().padStart(2, '0')}:${(total % 60).toString().padStart(2, '0')}`;
}

export default function WebcamRecorderTool() {
  const { language } = useLanguage();
  const t = copy[language];
  const [phase, setPhase] = useState<Phase>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [videoUrl, setVideoUrl] = useState('');
  const [error, setError] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const urlRef = useRef('');
  const mountedRef = useRef(true);
  const operationRef = useRef(0);
  const startedAtRef = useRef(0);
  const finalizedRef = useRef(false);
  const failedRef = useRef(false);
  const bytesRef = useRef(0);

  const stopTracks = () => {
    stopMediaStreamTracks(streamRef.current);
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  };
  const clearUrl = () => {
    revokeObjectUrl(urlRef.current);
    urlRef.current = '';
  };
  const reset = () => {
    operationRef.current += 1;
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop(); } catch { /* already inactive */ }
    }
    recorderRef.current = null;
    stopTracks(); clearUrl(); chunksRef.current = []; bytesRef.current = 0;
    finalizedRef.current = false; failedRef.current = false; startedAtRef.current = 0;
    setVideoUrl(''); setElapsedMs(0); setError(''); setPhase('idle');
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
    mountedRef.current = false;
    operationRef.current += 1;
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop(); } catch { /* already inactive */ }
    }
    recorderRef.current = null;
    stopMediaStreamTracks(streamRef.current);
    streamRef.current = null;
    revokeObjectUrl(urlRef.current);
    urlRef.current = '';
    chunksRef.current = [];
    };
  }, []);

  const failRecording = (message: string, operation: number) => {
    failedRef.current = true;
    stopTracks();
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop(); } catch { /* already inactive */ }
    }
    if (mountedRef.current && operation === operationRef.current) {
      setError(message); setPhase('idle');
    }
  };

  const startRecording = async () => {
    if (phase !== 'idle') return;
    setError(''); clearUrl(); chunksRef.current = []; bytesRef.current = 0; finalizedRef.current = false; failedRef.current = false;
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { setError(t.unsupported); return; }
    const mimeType = selectWebmMimeType();
    if (!mimeType) { setError(t.unsupported); return; }
    const operation = ++operationRef.current;
    setPhase('requesting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' }, audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (!mountedRef.current || operation !== operationRef.current) { stopMediaStreamTracks(stream); return; }
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        void videoRef.current.play().catch(() => { /* autoplay may require a user gesture */ });
      }
      const recorder = new MediaRecorder(stream, { mimeType });
      recorderRef.current = recorder;
      recorder.addEventListener('dataavailable', (event) => {
        if (operation !== operationRef.current || finalizedRef.current || failedRef.current) return;
        bytesRef.current += event.data.size;
        if (bytesRef.current > MAX_RECORDING_BYTES) { failRecording(t.memory, operation); return; }
        if (event.data.size) chunksRef.current.push(event.data);
      });
      recorder.addEventListener('error', () => {
        if (operation !== operationRef.current || finalizedRef.current) return;
        failRecording(t.failed, operation);
      }, { once: true });
      recorder.addEventListener('stop', () => {
        if (operation !== operationRef.current || finalizedRef.current) return;
        stopTracks();
        finalizedRef.current = true;
        recorderRef.current = null;
        if (failedRef.current) { chunksRef.current = []; return; }
        const blob = new Blob(chunksRef.current, { type: mimeType });
        chunksRef.current = [];
        if (!blob.size || blob.size > MAX_RECORDING_BYTES || !mountedRef.current) { if (mountedRef.current) { setError(blob.size > MAX_RECORDING_BYTES ? t.memory : t.failed); setPhase('idle'); } return; }
        const url = URL.createObjectURL(blob); urlRef.current = url;
        if (mountedRef.current) { setVideoUrl(url); setPhase('done'); }
      }, { once: true });
      recorder.start(250);
      startedAtRef.current = Date.now(); setElapsedMs(0); setPhase('recording');
    } catch (cause) {
      if (operation !== operationRef.current || !mountedRef.current) return;
      stopTracks(); setError(classifyMediaError(cause, language)); setPhase('idle');
    }
  };

  const stopRecording = () => {
    const recorder = recorderRef.current;
    if (!recorder || recorder.state === 'inactive' || finalizedRef.current) return;
    setElapsedMs(Math.min(Date.now() - startedAtRef.current, MAX_RECORDING_MS)); setPhase('finalizing');
    try { recorder.stop(); } catch { failRecording(t.failed, operationRef.current); }
  };

  useEffect(() => {
    if (phase !== 'recording') return undefined;
    const timer = window.setInterval(() => {
      const next = Date.now() - startedAtRef.current;
      setElapsedMs(Math.min(next, MAX_RECORDING_MS));
      if (next >= MAX_RECORDING_MS) stopRecording();
    }, 200);
    return () => window.clearInterval(timer);
  }, [phase]);

  const download = () => {
    if (!videoUrl) return;
    const anchor = document.createElement('a'); anchor.href = videoUrl; anchor.download = 'bmo-webcam-recording.webm';
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
  };

  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="webcam-recorder-title" dir={language === 'ar' ? 'rtl' : 'ltr'}>
    <div className="mb-6 flex items-start gap-3"><span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-700"><Camera size={20} /></span><div><h2 id="webcam-recorder-title" className="text-lg font-bold text-slate-950">{t.title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p></div></div>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5"><video ref={videoRef} muted autoPlay playsInline controls={false} className="aspect-video w-full rounded-xl bg-slate-950 object-contain" aria-label={t.title} />
      <p className="mt-3 text-center font-mono text-3xl font-bold tabular-nums text-slate-900" aria-live="off">{t.elapsed}: {formatWebcamDuration(elapsedMs)}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">{phase === 'idle' && <Button type="button" onClick={() => void startRecording()} className="min-h-11 rounded-xl bg-rose-600 hover:bg-rose-700"><Video size={17} className="me-2" />{t.start}</Button>}{phase === 'requesting' && <p role="status" className="py-3 text-sm font-medium text-slate-600">{t.permissionBusy}</p>}{phase === 'recording' && <Button type="button" onClick={stopRecording} className="min-h-11 rounded-xl bg-rose-600 hover:bg-rose-700"><Square size={16} className="me-2" />{t.stop}</Button>}{phase === 'finalizing' && <p role="status" className="py-3 text-sm font-medium text-slate-600">{t.finishing}</p>}{phase === 'done' && <><Button type="button" onClick={download} className="min-h-11 rounded-xl"><Download size={17} className="me-2" />{t.download}</Button><Button type="button" variant="outline" onClick={reset} className="min-h-11 rounded-xl"><RotateCcw size={17} className="me-2" />{t.newTake}</Button></>}</div>{phase === 'recording' && <p role="status" className="mt-3 text-center text-sm font-medium text-rose-700">{t.recording}</p>}</div>
    {videoUrl && <div className="mt-5 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4" role="status"><p className="text-sm font-semibold text-emerald-900">{t.ready}</p><video controls preload="metadata" src={videoUrl} className="w-full rounded-xl" /><Button type="button" variant="outline" onClick={download} className="w-full rounded-xl border-emerald-300 bg-white"><Download size={16} className="me-2" />{t.download}</Button></div>}
    {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{error}</p>}
    <p className="mt-5 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600">{t.privateNote}</p><p className="mt-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-3 text-xs leading-5 text-blue-900">{t.browserNote}</p>
  </section>;
}
