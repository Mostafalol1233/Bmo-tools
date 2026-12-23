import { fileStem, makeOutput, requireFile, type RunResult } from '@/lib/second-tools/common';

const PPTX_MIME = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
const MAX_PAGES = 50;
const MAX_RENDER_DIMENSION = 3_200;
const MAX_RENDER_PIXELS = 12_000_000;
const SLIDE_WIDTH_EMU = 12_192_000; // 13.333in
const SLIDE_HEIGHT_EMU = 6_858_000; // 7.5in
const REL_NS = 'http://schemas.openxmlformats.org/package/2006/relationships';

let workerUrl: string | undefined;

function xml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]!);
}

async function loadPdfJs(): Promise<any> {
  const pdfjs: any = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (!workerUrl) {
    const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
    workerUrl = worker.default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  }
  return pdfjs;
}

function boundedScale(page: any, requestedScale: number): number {
  const viewport = page.getViewport({ scale: requestedScale });
  const width = Math.max(1, Math.ceil(viewport.width));
  const height = Math.max(1, Math.ceil(viewport.height));
  const dimensionFactor = Math.min(1, MAX_RENDER_DIMENSION / Math.max(width, height));
  const pixelFactor = Math.min(1, Math.sqrt(MAX_RENDER_PIXELS / (width * height)));
  return requestedScale * Math.min(dimensionFactor, pixelFactor);
}

export function fitImageToSlide(width: number, height: number): { x: number; y: number; cx: number; cy: number } {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) throw new Error('Image dimensions must be positive numbers.');
  const scale = Math.min(SLIDE_WIDTH_EMU / width, SLIDE_HEIGHT_EMU / height);
  const cx = Math.max(1, Math.round(width * scale));
  const cy = Math.max(1, Math.round(height * scale));
  return { x: Math.round((SLIDE_WIDTH_EMU - cx) / 2), y: Math.round((SLIDE_HEIGHT_EMU - cy) / 2), cx, cy };
}

async function renderPage(page: any, requestedScale: number): Promise<{ blob: Blob; width: number; height: number }> {
  const scale = boundedScale(page, requestedScale);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.ceil(viewport.width));
  canvas.height = Math.max(1, Math.ceil(viewport.height));
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) throw new Error('Canvas rendering is not available in this browser.');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: context, viewport, canvas }).promise;
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  const width = canvas.width;
  const height = canvas.height;
  canvas.width = 0;
  canvas.height = 0;
  if (!blob) throw new Error('A PDF page could not be rendered as PNG.');
  return { blob, width, height };
}

function relationship(id: string, type: string, target: string): string {
  return `<Relationship Id="${id}" Type="${type}" Target="${target}"/>`;
}

/** Generate the package-level and presentation XML parts for an image-only deck. */
export function generatePresentationParts(pageCount: number): Record<string, string> {
  const slideIds = Array.from({ length: pageCount }, (_, index) => `<p:sldId id="${256 + index}" r:id="rId${index + 2}"/>`).join('');
  const slideRelationships = Array.from({ length: pageCount }, (_, index) => relationship(`rId${index + 2}`, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide', `slides/slide${index + 1}.xml`)).join('');
  const slideOverrides = Array.from({ length: pageCount }, (_, index) => `<Override PartName="/ppt/slides/slide${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('');
  return {
    '[Content_Types].xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${slideOverrides}</Types>`,
    '_rels/.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${REL_NS}">${relationship('rId1', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument', 'ppt/presentation.xml')}</Relationships>`,
    'ppt/presentation.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" saveSubsetFonts="0" autoCompressPictures="0"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slideIds}</p:sldIdLst><p:sldSz cx="${SLIDE_WIDTH_EMU}" cy="${SLIDE_HEIGHT_EMU}" type="screen16x9"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`,
    'ppt/_rels/presentation.xml.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${REL_NS}">${relationship('rId1', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster', 'slideMasters/slideMaster1.xml')}${slideRelationships}</Relationships>`,
    'ppt/slideMasters/slideMaster1.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld name="Master"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMap accent1="accent1" accent2="accent2" bg1="lt1" bg2="lt2" tx1="dk1" tx2="dk2" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="1" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>`,
    'ppt/slideMasters/_rels/slideMaster1.xml.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${REL_NS}">${relationship('rId1', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout', '../slideLayouts/slideLayout1.xml')}${relationship('rId2', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme', '../theme/theme1.xml')}</Relationships>`,
    'ppt/slideLayouts/slideLayout1.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1"><p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`,
    'ppt/slideLayouts/_rels/slideLayout1.xml.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${REL_NS}">${relationship('rId1', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster', '../slideMasters/slideMaster1.xml')}</Relationships>`,
    'ppt/theme/theme1.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme"><a:themeElements><a:clrScheme name="Office"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="1F497D"/></a:dk2><a:lt2><a:srgbClr val="EEECE1"/></a:lt2><a:accent1><a:srgbClr val="4F81BD"/></a:accent1><a:accent2><a:srgbClr val="C0504D"/></a:accent2><a:accent3><a:srgbClr val="9BBB59"/></a:accent3><a:accent4><a:srgbClr val="8064A2"/></a:accent4><a:accent5><a:srgbClr val="4BACC6"/></a:accent5><a:accent6><a:srgbClr val="F79646"/></a:accent6><a:hlink><a:srgbClr val="0000FF"/></a:hlink><a:folHlink><a:srgbClr val="800080"/></a:folHlink></a:clrScheme><a:fontScheme name="Office"><a:majorFont><a:latin typeface="Aptos Display"/></a:majorFont><a:minorFont><a:latin typeface="Aptos"/></a:minorFont></a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst/><a:lnStyleLst/><a:effectStyleLst/><a:bgFillStyleLst/></a:fmtScheme></a:themeElements></a:theme>`,
  };
}

function slideXml(image: { x: number; y: number; cx: number; cy: number }): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld name="PDF page image"><p:bg><p:bgPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr><p:pic><p:nvPicPr><p:cNvPr id="2" name="PDF page image"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="${image.x}" y="${image.y}"/><a:ext cx="${image.cx}" cy="${image.cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;
}

function slideRelationships(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${REL_NS}">${relationship('rId1', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout', '../slideLayouts/slideLayout1.xml')}${relationship('rId2', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image', '../media/image.png')}</Relationships>`;
}

export async function runNextPdfPptxTool(
  tool: { id: string; op: string },
  files: File[],
  values: Record<string, string>,
  progress?: (n: number) => void,
): Promise<RunResult | null> {
  if (tool.op !== 'pdfToPptx' && tool.id !== 'pdf-to-pptx') return null;
  const file = requireFile(files);
  if (file.type && file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) throw new Error('Choose a PDF file.');
  const requestedPages = Number(values.maxPages || values.pages || MAX_PAGES);
  const pageLimit = Number.isFinite(requestedPages) ? Math.max(1, Math.min(MAX_PAGES, Math.floor(requestedPages))) : MAX_PAGES;
  const requestedScale = Number(values.scale || '1.5');
  if (!Number.isFinite(requestedScale)) throw new Error('Scale must be a valid number.');
  const scale = Math.max(0.5, Math.min(2.5, requestedScale));
  const pdfjs = await loadPdfJs();
  let pdf: any;
  try {
    pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  } catch {
    throw new Error('This PDF could not be opened. It may be damaged or password-protected.');
  }
  if (!Number.isFinite(pdf.numPages) || pdf.numPages < 1) throw new Error('The PDF has no pages.');
  const count = Math.min(pdf.numPages, pageLimit);
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  const parts = generatePresentationParts(count);
  Object.entries(parts).forEach(([name, content]) => zip.file(name, content));
  progress?.(0);
  for (let index = 0; index < count; index += 1) {
    const page = await pdf.getPage(index + 1);
    const image = await renderPage(page, scale);
    const imageName = `image${index + 1}.png`;
    zip.file(`ppt/media/${imageName}`, image.blob);
    zip.file(`ppt/slides/slide${index + 1}.xml`, slideXml(fitImageToSlide(image.width, image.height)));
    zip.file(`ppt/slides/_rels/slide${index + 1}.xml.rels`, slideRelationships().replace('../media/image.png', `../media/${imageName}`));
    progress?.(Math.round(((index + 1) / count) * 100));
  }
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  const check = await JSZip.loadAsync(blob);
  const requiredParts = ['[Content_Types].xml', '_rels/.rels', 'ppt/presentation.xml', ...Array.from({ length: count }, (_, index) => `ppt/slides/slide${index + 1}.xml`)];
  const missingPart = requiredParts.find((part) => !check.file(part));
  if (missingPart) throw new Error(`The generated PPTX package is incomplete (missing ${missingPart}).`);
  const truncated = pdf.numPages > count ? ` Only the first ${count} of ${pdf.numPages} pages were included.` : '';
  const detail = `Each slide contains one rendered PNG of the corresponding PDF page, centered on a white 16:9 canvas with its original aspect ratio preserved. The result is image-based: text, objects, links, and layout are not editable PowerPoint elements.${truncated}`;
  return {
    files: [makeOutput(`${fileStem(file)}-slides.pptx`, blob, PPTX_MIME)],
    summary: `Created ${count} image-based PowerPoint slide${count === 1 ? '' : 's'} from PDF page renderings; slides are not editable text/layout.`,
    detail,
  };
}
