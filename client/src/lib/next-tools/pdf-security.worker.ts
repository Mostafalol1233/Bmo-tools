import createQpdf from '@neslinesli93/qpdf-wasm';
import wasmUrl from '@neslinesli93/qpdf-wasm/dist/qpdf.wasm?url';

type Operation = 'protect' | 'unlock';
type Request = {
  id: number;
  operation: Operation;
  bytes: Uint8Array;
  userPassword?: string;
  ownerPassword?: string;
};
type Response =
  | { id: number; type: 'progress'; value: number }
  | { id: number; type: 'success'; bytes: Uint8Array }
  | { id: number; type: 'error'; message: string };

type FileSystem = {
  writeFile: (path: string, data: Uint8Array) => void;
  readFile: (path: string) => Uint8Array;
  unlink?: (path: string) => void;
};
type Qpdf = {
  callMain: (args: string[]) => number;
  FS: FileSystem;
};

const workerScope = self as unknown as {
  postMessage: (message: Response, transfer?: Transferable[]) => void;
};

let qpdfPromise: Promise<Qpdf> | undefined;
const INPUT_PATH = '/bmo-input.pdf';
const OUTPUT_PATH = '/bmo-output.pdf';

function post(message: Response): void {
  workerScope.postMessage(message);
}

function loadQpdf(): Promise<Qpdf> {
  qpdfPromise ??= (createQpdf as unknown as (options: Record<string, unknown>) => Promise<Qpdf>)({
    locateFile: () => wasmUrl,
  });
  return qpdfPromise;
}

function cleanup(fs: FileSystem): void {
  for (const path of [INPUT_PATH, OUTPUT_PATH]) {
    try {
      fs.unlink?.(path);
    } catch {
      // A missing temporary file is already clean.
    }
  }
}

self.onmessage = async (event: MessageEvent<Request>) => {
  const request = event.data;
  if (!request || (request.operation !== 'protect' && request.operation !== 'unlock')) return;

  let fs: FileSystem | undefined;
  try {
    post({ id: request.id, type: 'progress', value: 5 });
    const qpdf = await loadQpdf();
    fs = qpdf.FS;
    // The package declaration omits writeFile although the README documents it.
    fs.writeFile(INPUT_PATH, request.bytes);
    post({ id: request.id, type: 'progress', value: 35 });

    const args = request.operation === 'protect'
      ? ['--encrypt', request.userPassword ?? '', request.ownerPassword ?? '', '256', '--', INPUT_PATH, OUTPUT_PATH]
      : [`--password=${request.userPassword ?? ''}`, '--decrypt', INPUT_PATH, OUTPUT_PATH];
    const exitCode = qpdf.callMain(args);
    if (exitCode !== 0) throw new Error('qpdf could not process the PDF.');

    post({ id: request.id, type: 'progress', value: 90 });
    const output = fs.readFile(OUTPUT_PATH);
    const result = new Uint8Array(output);
    workerScope.postMessage({ id: request.id, type: 'success', bytes: result }, [result.buffer]);
  } catch {
    post({
      id: request.id,
      type: 'error',
      message: request.operation === 'protect'
        ? 'The PDF could not be protected. Check the PDF and password requirements. / تعذّرت حماية ملف PDF. تحقّق من الملف ومتطلبات كلمة المرور.'
        : 'The PDF could not be opened with the supplied password. / تعذّر فتح ملف PDF بكلمة المرور المُدخلة.',
    });
  } finally {
    if (fs) cleanup(fs);
  }
};
