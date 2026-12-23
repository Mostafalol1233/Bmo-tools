import Upscaler from 'upscaler';
import esrganSlim2x from '@upscalerjs/esrgan-slim/2x';
import { fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const MAX_FILE_BYTES = 20 * 1024 * 1024;
const SCALE = 2;
const MAX_OUTPUT_DIMENSION = 4_096;
const MAX_OUTPUT_PIXELS = 12_000_000;
const PNG_MIME = 'image/png';

type Progress = (percent: number) => void;

function report(progress: Progress | undefined, percent: number): void {
  progress?.(Math.max(0, Math.min(100, Math.round(percent))));
}

function browserError(english: string, arabic: string): Error {
  return new Error(`${english} / ${arabic}`);
}

function dataUrlToPng(dataUrl: string): Blob {
  const match = dataUrl.match(/^data:image\/png;base64,([^]+)$/i);
  if (!match) throw new Error('The upscaler returned an invalid PNG image. / أعاد محرك التكبير صورة PNG غير صالحة.');

  try {
    const binary = atob(match[1]);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return new Blob([bytes], { type: PNG_MIME });
  } catch (error) {
    const detail = error instanceof Error ? `: ${error.message}` : '';
    throw new Error(`The upscaler returned unreadable PNG data${detail}. / أعاد محرك التكبير بيانات PNG غير قابلة للقراءة${detail}`);
  }
}

/**
 * Upscale one image locally in the browser with ESRGAN Slim 2x and return a PNG.
 * No image bytes are uploaded; the first run may download the model through the
 * browser's normal module/model loading. `progress` receives values from 0 to 100.
 */
export async function runImageUpscaler(file: File, progress?: Progress): Promise<RunResult> {
  if (!(file instanceof File)) throw new Error('Choose an image file. / اختر ملف صورة.');
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('Images are limited to 20 MB. / الصور محدودة بحجم 20 ميغابايت.');
  }
  if (!file.type.startsWith('image/')) {
    throw new Error('Choose a supported image file. / اختر ملف صورة مدعومًا.');
  }
  if (typeof document === 'undefined' || typeof createImageBitmap !== 'function') {
    throw browserError('Image upscaling requires a browser with ImageBitmap and canvas support.', 'يتطلب تكبير الصور متصفحًا يدعم ImageBitmap وCanvas.');
  }

  let bitmap: ImageBitmap | undefined;
  let upscaler: InstanceType<typeof Upscaler> | undefined;
  try {
    report(progress, 2);
    try {
      bitmap = await createImageBitmap(file);
    } catch (error) {
      const detail = error instanceof Error ? `: ${error.message}` : '';
      throw new Error(`The image could not be decoded${detail}. / تعذّر فك ترميز الصورة${detail}`);
    }

    const outputWidth = bitmap.width * SCALE;
    const outputHeight = bitmap.height * SCALE;
    if (bitmap.width < 1 || bitmap.height < 1) {
      throw new Error('The image has no usable dimensions. / لا تحتوي الصورة على أبعاد صالحة.');
    }
    if (outputWidth > MAX_OUTPUT_DIMENSION || outputHeight > MAX_OUTPUT_DIMENSION) {
      throw new Error(`The 2x output cannot exceed ${MAX_OUTPUT_DIMENSION}px on either side. / لا يجوز أن يتجاوز الناتج 2x مقدار ${MAX_OUTPUT_DIMENSION} بكسل في أي ضلع.`);
    }
    if (outputWidth * outputHeight > MAX_OUTPUT_PIXELS) {
      throw new Error('The 2x output cannot exceed 12 megapixels. / لا يجوز أن يتجاوز الناتج 2x دقة 12 ميغابكسل.');
    }

    report(progress, 8);
    upscaler = new Upscaler({ model: esrganSlim2x });
    await upscaler.ready;
    report(progress, 15);

    let result: string;
    try {
      result = await upscaler.upscale(bitmap, {
        output: 'base64',
        progress: (percent) => report(progress, 15 + percent * 0.8),
      });
    } catch (error) {
      const detail = error instanceof Error ? `: ${error.message}` : '';
      throw new Error(`The image could not be upscaled in this browser${detail}. / تعذّر تكبير الصورة في هذا المتصفح${detail}`);
    }

    const png = dataUrlToPng(result);
    report(progress, 100);
    return {
      files: [makeOutput(`${fileStem(file)}-2x.png`, png, PNG_MIME)],
      summary: 'Image upscaled 2x locally with ESRGAN Slim and saved as PNG. / كُبّرت الصورة 2x محليًا باستخدام ESRGAN Slim وحُفظت بصيغة PNG.',
      detail: `Output dimensions: ${outputWidth}×${outputHeight}px. The image was processed in the browser without an API or server. / أبعاد الناتج: ${outputWidth}×${outputHeight} بكسل. عولجت الصورة داخل المتصفح دون API أو خادم.`,
    };
  } finally {
    bitmap?.close();
    if (upscaler) await upscaler.dispose();
  }
}

/** Adapter for the second-tool runner convention when the tool is invoked with a file list. */
export async function runNextImageUpscalerTool(files: File[], progress?: Progress): Promise<RunResult> {
  return runImageUpscaler(requireFile(files), progress);
}
