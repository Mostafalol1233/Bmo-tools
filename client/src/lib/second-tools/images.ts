import type { SecondTool } from '@/lib/second-tool-catalog';
import { clamp, fileStem, makeOutput, requireFile, type OutputFile } from './common';
import { batchOutputName, formatBytes, parseBatchOptions, type BatchOptions } from './image-batch';

const hexRgb = (hex: string): [number, number, number] => {
  const value = hex.replace('#', '').trim();
  const normalized = value.length === 3 ? [...value].map((part) => part + part).join('') : value;
  const match = normalized.match(/^[0-9a-f]{6}$/i);
  if (!match) throw new Error('Choose a valid six-digit color.');
  return [parseInt(normalized.slice(0, 2), 16), parseInt(normalized.slice(2, 4), 16), parseInt(normalized.slice(4, 6), 16)];
};

async function loadBitmap(file: File) {
  try { return await createImageBitmap(file); }
  catch { throw new Error(`Could not decode “${file.name}”. Choose a supported image format.`); }
}
function canvas(width: number, height: number) {
  const element = document.createElement('canvas');
  element.width = Math.max(1, Math.ceil(width)); element.height = Math.max(1, Math.ceil(height));
  const ctx = element.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas is not available in this browser.');
  return { element, ctx };
}
function canvasBlob(element: HTMLCanvasElement, type = 'image/png', quality = 0.92): Promise<Blob> {
  return new Promise((resolve, reject) => element.toBlob((blob) => {
    if (!blob) { reject(new Error('This browser could not encode the selected image format.')); return; }
    if (blob.type !== type) { reject(new Error(`This browser does not support ${type === 'image/jpeg' ? 'JPG' : type === 'image/webp' ? 'WebP' : 'PNG'} output.`)); return; }
    resolve(blob);
  }, type, quality));
}
async function assertCanvasEncodingSupport(type: string) {
  const { element } = canvas(1, 1);
  await canvasBlob(element, type, 0.9);
}
function imageOutput(file: File, blob: Blob, suffix: string, ext = 'png'): OutputFile {
  return { name: `${fileStem(file)}-${suffix}.${ext}`, blob, type: blob.type || `image/${ext}` };
}
function drawCover(ctx: CanvasRenderingContext2D, image: ImageBitmap, x: number, y: number, width: number, height: number) {
  const scale = Math.max(width / image.width, height / image.height);
  const sw = width / scale; const sh = height / scale;
  ctx.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, x, y, width, height);
}
function drawContain(ctx: CanvasRenderingContext2D, image: ImageBitmap, x: number, y: number, width: number, height: number) {
  const scale = Math.min(width / image.width, height / image.height);
  const w = image.width * scale; const h = image.height * scale;
  ctx.drawImage(image, x + (width - w) / 2, y + (height - h) / 2, w, h);
}
function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + radius, y); ctx.arcTo(x + w, y, x + w, y + h, radius); ctx.arcTo(x + w, y + h, x, y + h, radius); ctx.arcTo(x, y + h, x, y, radius); ctx.arcTo(x, y, x + w, y, radius); ctx.closePath();
}
function drawPositionedText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, height: number, position: string, size: number, color: string) {
  const font = `700 ${size}px system-ui, Arial, sans-serif`;
  ctx.font = font;
  ctx.textAlign = position.endsWith('left') ? 'left' : position.endsWith('right') ? 'right' : 'center';
  ctx.textBaseline = position.startsWith('top') ? 'top' : 'bottom';
  const margin = Math.max(12, size * 0.5);
  const tx = position.endsWith('left') ? x + margin : position.endsWith('right') ? x + width - margin : x + width / 2;
  const ty = position.startsWith('top') ? y + margin : position.startsWith('bottom') ? y + height - margin : y + height / 2;
  ctx.lineWidth = Math.max(2, size * 0.12); ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.fillStyle = color;
  ctx.strokeText(text, tx, ty, width - margin * 2); ctx.fillText(text, tx, ty, width - margin * 2);
}

export async function runImageTool(tool: SecondTool, files: File[], values: Record<string, string>): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const op = tool.op;
  const file = requireFile(files);
  const base = fileStem(file);

  if (op === 'imageCollage') {
    const second = requireFile(files, 1);
    const [a, b] = await Promise.all([loadBitmap(file), loadBitmap(second)]);
    try {
      const sideBySide = values.layout !== 'stack';
      const gap = clamp(Number(values.gap || 12), 0, 200);
      const cellW = Math.max(a.width, b.width); const cellH = Math.max(a.height, b.height);
      const width = sideBySide ? cellW * 2 + gap : cellW;
      const height = sideBySide ? cellH : cellH * 2 + gap;
      const { element, ctx } = canvas(width, height);
      ctx.fillStyle = values.background || '#ffffff'; ctx.fillRect(0, 0, width, height);
      drawContain(ctx, a, 0, 0, cellW, cellH);
      drawContain(ctx, b, sideBySide ? cellW + gap : 0, sideBySide ? 0 : cellH + gap, cellW, cellH);
      const blob = await canvasBlob(element);
      return { files: [imageOutput(file, blob, 'collage')], summary: 'Two images combined into one PNG canvas.' };
    } finally { a.close(); b.close(); }
  }

  if (op === 'imageContact' || op === 'imageBatchResize') {
    if (files.length < 2) throw new Error('Choose at least two images.');
    if (op === 'imageBatchResize') {
      const options: BatchOptions = parseBatchOptions(values);
      await assertCanvasEncodingSupport(options.mimeType);
      const outputs: OutputFile[] = [];
      const usedNames = new Set<string>();
      const report: string[] = [];
      for (const input of files) {
        const bitmap = await loadBitmap(input);
        try {
          const scale = Math.min(1, options.maxWidth / bitmap.width, options.maxHeight / bitmap.height);
          const { element, ctx } = canvas(bitmap.width * scale, bitmap.height * scale);
          if (options.format === 'jpg') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, element.width, element.height);
          }
          ctx.drawImage(bitmap, 0, 0, element.width, element.height);
          const blob = await canvasBlob(element, options.mimeType, options.quality / 100);
          outputs.push({ name: batchOutputName(fileStem(input), options.extension, usedNames), blob, type: blob.type });
          report.push(`${input.name}: ${bitmap.width}×${bitmap.height} → ${element.width}×${element.height}; ${formatBytes(input.size)} → ${formatBytes(blob.size)}`);
        } finally { bitmap.close(); }
      }
      const qualityNote = options.format === 'png' ? ' PNG keeps transparency; quality is not used.' : ` ${options.format.toUpperCase()} quality: ${options.quality}%.`;
      return { files: outputs, summary: `${outputs.length} images resized as ${options.format.toUpperCase()} to fit ${options.maxWidth} × ${options.maxHeight}px.${qualityNote}`, detail: report.join('\n') };
    }
    const columns = clamp(Math.floor(Number(values.columns || 3)), 1, 8);
    const thumbWidth = clamp(Math.floor(Number(values.thumbWidth || 240)), 80, 1000);
    const cellHeight = Math.round(thumbWidth * 0.72);
    const labelHeight = 34; const gap = 16;
    const rows = Math.ceil(files.length / columns);
    const { element, ctx } = canvas(gap + columns * (thumbWidth + gap), gap + rows * (cellHeight + labelHeight + gap));
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, element.width, element.height);
    for (let index = 0; index < files.length; index += 1) {
      const bitmap = await loadBitmap(files[index]);
      const x = gap + (index % columns) * (thumbWidth + gap);
      const y = gap + Math.floor(index / columns) * (cellHeight + labelHeight + gap);
      ctx.fillStyle = '#fff'; ctx.fillRect(x, y, thumbWidth, cellHeight);
      drawContain(ctx, bitmap, x, y, thumbWidth, cellHeight);
      ctx.fillStyle = '#0f172a'; ctx.font = '12px system-ui,Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(files[index].name.slice(0, 38), x, y + cellHeight + 8, thumbWidth);
      bitmap.close();
    }
    return { files: [imageOutput(file, await canvasBlob(element), 'contact-sheet')], summary: `Created a contact sheet for ${files.length} images.` };
  }

  if (op === 'imageGridSplit') {
    const bitmap = await loadBitmap(file);
    try {
      const rows = clamp(Math.floor(Number(values.rows || 2)), 1, 12);
      const columns = clamp(Math.floor(Number(values.columns || 2)), 1, 12);
      const outputs: OutputFile[] = [];
      for (let row = 0; row < rows; row += 1) for (let col = 0; col < columns; col += 1) {
        const x = Math.floor(col * bitmap.width / columns); const y = Math.floor(row * bitmap.height / rows);
        const w = Math.floor((col + 1) * bitmap.width / columns) - x; const h = Math.floor((row + 1) * bitmap.height / rows) - y;
        const { element, ctx } = canvas(w, h); ctx.drawImage(bitmap, x, y, w, h, 0, 0, w, h);
        outputs.push(imageOutput(file, await canvasBlob(element), `tile-${row + 1}-${col + 1}`));
      }
      return { files: outputs, summary: `Image divided into ${outputs.length} equal tiles.` };
    } finally { bitmap.close(); }
  }

  const bitmap = await loadBitmap(file);
  try {
    let width = bitmap.width; let height = bitmap.height;
    let canvasWidth = width; let canvasHeight = height;
    if (op === 'imageCrop') {
      const x = Math.floor(Number(values.x || 0)); const y = Math.floor(Number(values.y || 0));
      width = Number(values.width || 0) > 0 ? Math.floor(Number(values.width)) : bitmap.width - x;
      height = Number(values.height || 0) > 0 ? Math.floor(Number(values.height)) : bitmap.height - y;
      if (x < 0 || y < 0 || width <= 0 || height <= 0 || x + width > bitmap.width || y + height > bitmap.height) throw new Error(`Crop rectangle exceeds the image (${bitmap.width} × ${bitmap.height}px).`);
      canvasWidth = width; canvasHeight = height;
    } else if (op === 'imageRotate') {
      const angle = Number(values.angle || 90);
      if (![90, 180, 270].includes(angle)) throw new Error('Choose a rotation of 90, 180, or 270 degrees.');
      if (angle === 90 || angle === 270) [canvasWidth, canvasHeight] = [height, width];
    } else if (op === 'imageBorder') {
      const b = Math.floor(Number(values.thickness || 24)); canvasWidth += b * 2; canvasHeight += b * 2;
    } else if (op === 'imagePadding') {
      const p = Math.floor(Number(values.padding || 40)); canvasWidth += p * 2; canvasHeight += p * 2;
    } else if (op === 'imageBackground') {
      canvasWidth = width; canvasHeight = height;
    } else if (op === 'imageTile') {
      canvasWidth = width * clamp(Math.floor(Number(values.columns || 4)), 1, 20);
      canvasHeight = height * clamp(Math.floor(Number(values.rows || 4)), 1, 20);
    }

    const { element, ctx } = canvas(canvasWidth, canvasHeight);
    const bg = values.color || values.background || '#ffffff';
    if (['imageBorder', 'imagePadding', 'imageBackground', 'imageTile'].includes(op)) {
      ctx.fillStyle = op === 'imageBackground' ? bg : op === 'imageTile' ? (values.background || '#ffffff') : bg;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    }

    if (op === 'imageCrop') ctx.drawImage(bitmap, Number(values.x || 0), Number(values.y || 0), width, height, 0, 0, width, height);
    else if (op === 'imageRotate') {
      ctx.translate(canvasWidth / 2, canvasHeight / 2); ctx.rotate(Number(values.angle || 90) * Math.PI / 180); ctx.drawImage(bitmap, -width / 2, -height / 2);
    } else if (op === 'imageFlip') {
      if (values.axis === 'vertical') { ctx.translate(0, height); ctx.scale(1, -1); }
      else { ctx.translate(width, 0); ctx.scale(-1, 1); }
      ctx.drawImage(bitmap, 0, 0);
    } else if (op === 'imageWatermark' || op === 'imageText') {
      ctx.drawImage(bitmap, 0, 0);
      const text = (values.text || '').trim();
      if (!text) throw new Error('Enter the text to place on the image.');
      const size = clamp(Number(values.fontSize || 36), 8, 180);
      if (op === 'imageText') {
        ctx.font = `700 ${size}px system-ui,Arial,sans-serif`;
        const lines = text.split(/\r?\n/).slice(0, 6);
        const lineHeight = size * 1.25; const widest = Math.min(width - 32, Math.max(...lines.map((line) => ctx.measureText(line).width)) + 24);
        const x = values.position?.endsWith('left') ? 12 : values.position?.endsWith('right') ? width - widest - 12 : (width - widest) / 2;
        const y = values.position?.startsWith('top') ? 12 : height - lines.length * lineHeight - 12;
        ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(x, y, widest, lines.length * lineHeight + 12);
        ctx.fillStyle = values.color || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        lines.forEach((line, i) => ctx.fillText(line, x + widest / 2, y + lineHeight * i + lineHeight / 2 + 6, widest - 12));
      } else {
        ctx.globalAlpha = 0.72;
        drawPositionedText(ctx, text, 0, 0, width, height, values.position || 'bottom-right', size, values.color || '#ffffff');
      }
    } else if (op === 'imageGrayscale' || op === 'imageSepia' || op === 'imageInvert' || op === 'imageBrightness' || op === 'imageContrast' || op === 'imageSaturation' || op === 'imageBlur') {
      const amount = Number(values.amount || 1.2);
      const filter = op === 'imageGrayscale' ? 'grayscale(100%)' : op === 'imageSepia' ? 'sepia(100%)' : op === 'imageInvert' ? 'invert(100%)' : op === 'imageBrightness' ? `brightness(${amount})` : op === 'imageContrast' ? `contrast(${amount})` : op === 'imageSaturation' ? `saturate(${amount})` : `blur(${clamp(Number(values.radius || 5), 1, 30)}px)`;
      ctx.filter = filter; ctx.drawImage(bitmap, 0, 0); ctx.filter = 'none';
    } else if (op === 'imageSharpen') {
      ctx.drawImage(bitmap, 0, 0);
      const image = ctx.getImageData(0, 0, width, height); const src = image.data; const copy = new Uint8ClampedArray(src);
      for (let y = 1; y < height - 1; y += 1) for (let x = 1; x < width - 1; x += 1) {
        const i = (y * width + x) * 4;
        for (let c = 0; c < 3; c += 1) src[i + c] = clamp(5 * copy[i + c] - copy[i - 4 + c] - copy[i + 4 + c] - copy[i - width * 4 + c] - copy[i + width * 4 + c], 0, 255);
      }
      ctx.putImageData(image, 0, 0);
    } else if (op === 'imagePixelate') {
      const block = clamp(Math.floor(Number(values.block || 12)), 2, 80);
      const small = canvas(Math.max(1, Math.ceil(width / block)), Math.max(1, Math.ceil(height / block)));
      small.ctx.drawImage(bitmap, 0, 0, small.element.width, small.element.height);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(small.element, 0, 0, width, height); ctx.imageSmoothingEnabled = true;
    } else if (op === 'imageRounded') {
      const radius = clamp(Number(values.radius || 40), 0, Math.min(width, height) / 2);
      roundedRect(ctx, 0, 0, width, height, radius); ctx.clip(); ctx.drawImage(bitmap, 0, 0);
    } else if (op === 'imageBorder') {
      const b = Math.floor(Number(values.thickness || 24)); ctx.drawImage(bitmap, b, b); ctx.strokeStyle = bg; ctx.lineWidth = b; ctx.strokeRect(b / 2, b / 2, width + b, height + b);
    } else if (op === 'imagePadding') {
      const p = Math.floor(Number(values.padding || 40)); ctx.drawImage(bitmap, p, p);
    } else if (op === 'imageBackground') ctx.drawImage(bitmap, 0, 0);
    else if (op === 'imageChromaKey') {
      ctx.drawImage(bitmap, 0, 0);
      const image = ctx.getImageData(0, 0, width, height); const data = image.data;
      const [r, g, b] = hexRgb(values.color || '#00ff00'); const tolerance = clamp(Number(values.tolerance || 45), 0, 180);
      for (let i = 0; i < data.length; i += 4) {
        const distance = Math.sqrt((data[i] - r) ** 2 + (data[i + 1] - g) ** 2 + (data[i + 2] - b) ** 2);
        if (distance <= tolerance * 2.5) data[i + 3] = 0;
      }
      ctx.putImageData(image, 0, 0);
    } else if (op === 'imageTile') {
      const columns = clamp(Math.floor(Number(values.columns || 4)), 1, 20); const rows = clamp(Math.floor(Number(values.rows || 4)), 1, 20);
      for (let row = 0; row < rows; row += 1) for (let col = 0; col < columns; col += 1) ctx.drawImage(bitmap, col * width, row * height);
    } else if (op === 'imageMeme') {
      ctx.fillStyle = '#111827'; ctx.fillRect(0, 0, width, height); drawCover(ctx, bitmap, 0, 0, width, height);
      const size = clamp(Number(values.fontSize || 48), 12, 160); ctx.font = `900 ${size}px Impact,system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, size * 0.1); ctx.strokeStyle = '#000'; ctx.fillStyle = '#fff';
      const drawCaption = (text: string, y: number) => { if (!text.trim()) return; const lines = text.toUpperCase().match(/.{1,24}(?:\s|$)|.{1,24}/g) || []; lines.slice(0, 3).forEach((line, i) => { const yy = y + i * size * 1.12; ctx.strokeText(line.trim(), width / 2, yy, width - 24); ctx.fillText(line.trim(), width / 2, yy, width - 24); }); };
      drawCaption(values.top || '', 10); ctx.textBaseline = 'bottom'; drawCaption(values.bottom || '', height - 10 - size * 0.1);
    } else throw new Error('This image operation is not implemented.');

    const blob = await canvasBlob(element, 'image/png');
    return { files: [imageOutput(file, blob, op.replace(/^image/, '').toLowerCase() || 'edited')], summary: 'Edited image is ready as a transparent-capable PNG.' };
  } finally { bitmap.close(); }
}
