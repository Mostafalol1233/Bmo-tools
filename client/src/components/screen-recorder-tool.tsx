import { useEffect, useRef, useState } from 'react';
import { Download, MonitorUp, RotateCcw, Square, Video } from 'lucide-react';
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
  noSource: string; failed: string; finishing: string; ready: string; recording: string;
  memory: string; permissionBusy: string; systemAudio: string; systemAudioUnavailable: string;
  shareEnded: string;
};

const copy: Record<Language, Copy> = {
  en: {
    title: 'Record your screen',
    intro: 'Choose a screen, window, or browser tab in the browser dialog, then record a short local WebM clip.',
    start: 'Start recording', stop: 'Stop recording', newTake: 'New recording', download: 'Download recording',
    elapsed: 'Elapsed time',
    privateNote: 'Recording stays in this browser and is not uploaded. All shared tracks stop when you stop, cancel, end sharing, or close this tool.',
    browserNote: 'Requires HTTPS (or localhost), getDisplayMedia, and MediaRecorder with WebM support. System audio is requested only when the browser/source offers it; support varies and is not guaranteed. The timer is capped at 60 seconds, though background tabs may update it late. Output is WebM, not MP4.',
    unsupported: 'This browser cannot capture the screen or record it as WebM.',
    denied: 'Screen-sharing permission was denied or cancelled. Choose a screen, window, or tab and try again.',
    noSource: 'No screen, window, or tab was selected, or the selected source is no longer available.',
    failed: 'Screen recording could not be started or completed. Check the browser permissions and try again.',
    finishing: 'Preparing your recording…', ready: 'Recording is ready. Preview it or download the local WebM file.',
    recording: 'Recording', memory: 'The recording exceeded the 100 MiB memory limit.',
    permissionBusy: 'Waiting for you to choose a screen, window, or tab…',
    systemAudio: 'System audio track available', systemAudioUnavailable: 'System audio is not available for this source/browser',
    shareEnded: 'Screen sharing ended. Your recording is being finalized.',
  },
  ar: {
    title: 'تسجيل الشاشة',
    intro: 'اختر شاشة أو نافذة أو تبويبًا من نافذة المتصفح، ثم سجّل مقطع WebM محليًا قصيرًا.',
    start: 'بدء التسجيل', stop: 'إيقاف التسجيل', newTake: 'تسجيل جديد', download: 'تنزيل التسجيل',
    elapsed: 'الوقت المنقضي',
    privateNote: 'يبقى التسجيل داخل هذا المتصفح ولا يُرفع. تتوقف جميع المسارات عند الإيقاف أو الإلغاء أو انتهاء المشاركة أو إغلاق الأداة.',
    browserNote: 'يتطلب HTTPS (أو localhost)، ودعم getDisplayMedia وMediaRecorder مع WebM. يُطلب صوت النظام فقط عندما يتيحه المتصفح/المصدر؛ والدعم يختلف وليس مضمونًا. المؤقت محدود بـ60 ثانية، لكن قد تتأخر تحديثاته إذا كانت الصفحة في الخلفية. الناتج WebM وليس MP4.',
    unsupported: 'لا يستطيع هذا المتصفح التقاط الشاشة أو تسجيلها بصيغة WebM.',
    denied: 'رُفض إذن مشاركة الشاشة أو أُلغي الاختيار. اختر شاشة أو نافذة أو تبويبًا ثم حاول مرة أخرى.',
    noSource: 'لم تُختر شاشة أو نافذة أو تبويب، أو لم يعد المصدر المختار متاحًا.',
    failed: 'تعذر بدء تسجيل الشاشة أو إكماله. تحقق من أذونات المتصفح ثم حاول مرة أخرى.',
    finishing: 'جارٍ تجهيز التسجيل…', ready: 'التسجيل جاهز. عاينه أو نزّل ملف WebM المحلي.',
    recording: 'جارٍ التسجيل', memory: 'تجاوز التسجيل حد الذاكرة البالغ 100 ميبيبايت.',
    permissionBusy: 'بانتظار اختيار شاشة أو نافذة أو تبويب…',
    systemAudio: 'مسار صوت النظام متاح', systemAudioUnavailable: 'صوت النظام غير متاح لهذا المصدر/المتصفح',
    shareEnded: 'انتهت مشاركة الشاشة. جارٍ إنهاء التسجيل.',
  },
};

export function selectScreenWebmMimeType(mediaRecorder: Pick<typeof MediaRecorder, 'isTypeSupported'> | undefined = typeof MediaRecorder === 'undefined' ? undefined : MediaRecorder): string | undefined {
  return WEBM_TYPES.find((type) => mediaRecorder?.isTypeSupported(type));
}

export function classifyScreenMediaError(cause: unknown, language: Language): string {
  const t = copy[language];
  const name = cause instanceof DOMException ? cause.name : (cause as { name?: string } | null)?.name;
  if (name === 'NotAllowedError' || name === 'SecurityError' || name === 'AbortError') return t.denied;
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') return t.noSource;
  return t.failed;
}

export function stopScreenMediaStreamTracks(stream: MediaStream | null | undefined): void {
  stream?.getTracks().forEach((track) => track.stop());
}

export function revokeScreenObjectUrl(url: string): void {
  if (url) URL.revokeObjectURL(url);
}

export function formatScreenDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60).toString().padStart(2, '0')}:${(total % 60).toString().padStart(2, '0')}`;
}

export default function ScreenRecorderTool() {
  const { language } = useLanguage();
  const t = copy[language];
  const [phase, setPhase] = useState<Phase>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [videoUrl, setVideoUrl] = useState('');
  const [error, setError] = useState('');
  const [hasSystemAudio, setHasSystemAudio] = useState(false);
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
    stopScreenMediaStreamTracks(streamRef.current);
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  };
  const clearUrl = () => { revokeScreenObjectUrl(urlRef.current); urlRef.current = ''; };
  const reset = () => {
    operationRef.current += 1;
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch { /* already inactive */ } }
    recorderRef.current = null;
    stopTracks(); clearUrl(); chunksRef.current = []; bytesRef.current = 0;
    finalizedRef.current = false; failedRef.current = false; startedAtRef.current = 0;
    setVideoUrl(''); setElapsedMs(0); setError(''); setHasSystemAudio(false); setPhase('idle');
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false; operationRef.current += 1;
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch { /* already inactive */ } }
      recorderRef.current = null; stopScreenMediaStreamTracks(streamRef.current); streamRef.current = null;
      revokeScreenObjectUrl(urlRef.current); urlRef.current = ''; chunksRef.current = [];
    };
  }, []);

  const failRecording = (message: string, operation: number) => {
    failedRef.current = true; stopTracks();
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch { /* already inactive */ } }
    if (mountedRef.current && operation === operationRef.current) { setError(message); setPhase('idle'); }
  };

  const stopRecording = (message?: string) => {
    const recorder = recorderRef.current;
    if (!recorder || recorder.state === 'inactive' || finalizedRef.current) return;
    if (message) setError(message);
    setElapsedMs(Math.min(Date.now() - startedAtRef.current, MAX_RECORDING_MS)); setPhase('finalizing');
    try { recorder.stop(); } catch { failRecording(t.failed, operationRef.current); }
  };

  const startRecording = async () => {
    if (phase !== 'idle') return;
    setError(''); clearUrl(); chunksRef.current = []; bytesRef.current = 0; finalizedRef.current = false; failedRef.current = false; setHasSystemAudio(false);
    if (!navigator.mediaDevices?.getDisplayMedia || typeof MediaRecorder === 'undefined') { setError(t.unsupported); return; }
    const mimeType = selectScreenWebmMimeType();
    if (!mimeType) { setError(t.unsupported); return; }
    const operation = ++operationRef.current; setPhase('requesting');
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      if (!mountedRef.current || operation !== operationRef.current) { stopScreenMediaStreamTracks(stream); return; }
      streamRef.current = stream;
      setHasSystemAudio(stream.getAudioTracks().length > 0);
      if (videoRef.current) { videoRef.current.srcObject = stream; void videoRef.current.play().catch(() => { /* autoplay may require a user gesture */ }); }
      const recorder = new MediaRecorder(stream, { mimeType }); recorderRef.current = recorder;
      stream.getVideoTracks().forEach((track) => track.addEventListener('ended', () => stopRecording(t.shareEnded), { once: true }));
      recorder.addEventListener('dataavailable', (event) => {
        if (operation !== operationRef.current || finalizedRef.current || failedRef.current) return;
        bytesRef.current += event.data.size;
        if (bytesRef.current > MAX_RECORDING_BYTES) { failRecording(t.memory, operation); return; }
        if (event.data.size) chunksRef.current.push(event.data);
      });
      recorder.addEventListener('error', () => { if (operation === operationRef.current && !finalizedRef.current) failRecording(t.failed, operation); }, { once: true });
      recorder.addEventListener('stop', () => {
        if (operation !== operationRef.current || finalizedRef.current) return;
        stopTracks(); finalizedRef.current = true; recorderRef.current = null;
        if (failedRef.current) { chunksRef.current = []; return; }
        const blob = new Blob(chunksRef.current, { type: mimeType }); chunksRef.current = [];
        if (!blob.size || blob.size > MAX_RECORDING_BYTES || !mountedRef.current) { if (mountedRef.current) { setError(blob.size > MAX_RECORDING_BYTES ? t.memory : t.failed); setPhase('idle'); } return; }
        const url = URL.createObjectURL(blob); urlRef.current = url;
        if (mountedRef.current) { setError(''); setVideoUrl(url); setPhase('done'); }
      }, { once: true });
      recorder.start(250); startedAtRef.current = Date.now(); setElapsedMs(0); setPhase('recording');
    } catch (cause) {
      if (operation !== operationRef.current || !mountedRef.current) return;
      stopTracks(); setError(classifyScreenMediaError(cause, language)); setPhase('idle');
    }
  };

  useEffect(() => {
    if (phase !== 'recording') return undefined;
    const timer = window.setInterval(() => {
      const next = Date.now() - startedAtRef.current; setElapsedMs(Math.min(next, MAX_RECORDING_MS));
      if (next >= MAX_RECORDING_MS) stopRecording();
    }, 200);
    return () => window.clearInterval(timer);
  }, [phase]);

  const download = () => {
    if (!videoUrl) return;
    const anchor = document.createElement('a'); anchor.href = videoUrl; anchor.download = 'bmo-screen-recording.webm';
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
  };

  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="screen-recorder-title" dir={language === 'ar' ? 'rtl' : 'ltr'}>
    <div className="mb-6 flex items-start gap-3"><span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><MonitorUp size={20} /></span><div><h2 id="screen-recorder-title" className="text-lg font-bold text-slate-950">{t.title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p></div></div>
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5"><video ref={videoRef} muted autoPlay playsInline controls={false} className="aspect-video w-full rounded-xl bg-slate-950 object-contain" aria-label={t.title} />
      <p className="mt-3 text-center font-mono text-3xl font-bold tabular-nums text-slate-900" aria-live="off">{t.elapsed}: {formatScreenDuration(elapsedMs)}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">{phase === 'idle' && <Button type="button" onClick={() => void startRecording()} className="min-h-11 rounded-xl bg-blue-600 hover:bg-blue-700"><Video size={17} className="me-2" />{t.start}</Button>}{phase === 'requesting' && <p role="status" className="py-3 text-sm font-medium text-slate-600">{t.permissionBusy}</p>}{phase === 'recording' && <Button type="button" onClick={() => stopRecording()} className="min-h-11 rounded-xl bg-blue-600 hover:bg-blue-700"><Square size={16} className="me-2" />{t.stop}</Button>}{phase === 'finalizing' && <p role="status" className="py-3 text-sm font-medium text-slate-600">{t.finishing}</p>}{phase === 'done' && <><Button type="button" onClick={download} className="min-h-11 rounded-xl"><Download size={17} className="me-2" />{t.download}</Button><Button type="button" variant="outline" onClick={reset} className="min-h-11 rounded-xl"><RotateCcw size={17} className="me-2" />{t.newTake}</Button></>}</div>
      {phase === 'recording' && <p role="status" className="mt-3 text-center text-sm font-medium text-blue-700">{t.recording}{' — '}{hasSystemAudio ? t.systemAudio : t.systemAudioUnavailable}</p>}
    </div>
    {videoUrl && <div className="mt-5 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4" role="status"><p className="text-sm font-semibold text-emerald-900">{t.ready}</p><video controls preload="metadata" src={videoUrl} className="w-full rounded-xl" /><Button type="button" variant="outline" onClick={download} className="w-full rounded-xl border-emerald-300 bg-white"><Download size={16} className="me-2" />{t.download}</Button></div>}
    {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{error}</p>}
    <p className="mt-5 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600">{t.privateNote}</p><p className="mt-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-3 text-xs leading-5 text-blue-900">{t.browserNote}</p>
  </section>;
}
