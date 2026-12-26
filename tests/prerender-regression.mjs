import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'dist', 'public');
const toolsDir = path.join(publicDir, 'tools');
const sitemap = fs.readFileSync(path.join(root, 'client', 'public', 'sitemap.xml'), 'utf8');
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));

if (!fs.existsSync(toolsDir)) throw new Error('dist/public/tools is missing; run npm run build first');
const generated = fs.readdirSync(toolsDir).filter((entry) => fs.statSync(path.join(toolsDir, entry)).isDirectory()).sort();
const sitemapTools = [...sitemap.matchAll(/<loc>https:\/\/tools\.iammo\.dev\/tools\/([^<]+)<\/loc>/g)].map((match) => match[1]).sort();
const sitemapUrls = [...sitemap.matchAll(/<loc>[^<]+<\/loc>/g)];
if (sitemapUrls.length !== 453) throw new Error(`Expected 453 sitemap URLs, found ${sitemapUrls.length}`);
if (generated.length !== 450) throw new Error(`Expected 450 generated tools, found ${generated.length}`);
if (generated.length !== sitemapTools.length) throw new Error(`Generated ${generated.length} tools, sitemap lists ${sitemapTools.length}`);
if (generated.join('\n') !== sitemapTools.join('\n')) throw new Error('Generated tool ids do not exactly match sitemap tool ids');

for (const id of ['markdown-to-pdf', 'html-to-pdf', 'pdf-to-html', 'pdf-to-markdown', 'pdf-text-search', 'epub-to-text', 'text-to-epub', 'html-to-text', 'html-to-markdown', 'markdown-to-html', 'rtf-to-html', 'rtf-to-text', 'rtf-to-docx', 'txt-to-html', 'docx-to-json', 'docx-word-count', 'audio-peak-normalizer', 'image-caption-bar', 'webcam-recorder', 'screen-recorder', 'image-circle-crop', 'pdf-n-up', 'image-batch-rotate', 'image-batch-flip', 'image-batch-crop', 'image-compare', 'pdf-extract-attachments', 'images-to-gif', 'photo-editor', 'pdf-visual-signature', 'video-extract-frames', 'image-batch-watermark', 'pdf-booklet', 'pdf-to-long-image', 'image-color-palette', 'image-redact', 'threshold-image', 'duotone-generator', 'hue-shift', 'vignette-effect', 'posterize-image', 'solarize-image', 'emboss-effect', 'edge-detection', 'film-grain', 'photo-filter-presets', 'gamma-correction', 'photo-to-sketch', 'remove-metadata', 'screenshot-stitch-vertical', 'screenshot-stitch-horizontal', 'subtitle-shifter-resync', 'pdf-target-size-compress', 'image-passport-print-sheet', 'image-to-ascii-art', 'image-sprite-sheet-maker', 'social-image-pack-maker', 'heic-to-pdf', 'image-to-base64', 'image-halftone-dots', 'favicon-kit-generator', 'image-color-vision-simulator']) {
  const html = fs.readFileSync(path.join(toolsDir, id, 'index.html'), 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing SEO metadata or bilingual content for ${id}`);
}

for (const id of ['docx-heading-outline', 'docx-hyperlink-report', 'docx-notes-to-json', 'pptx-to-json', 'pptx-slide-inventory', 'pptx-hyperlink-report']) {
  const html = fs.readFileSync(path.join(toolsDir, id, 'index.html'), 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

for (const id of ['image-duplicate-finder', 'video-scene-cuts']) {
  const html = fs.readFileSync(path.join(toolsDir, id, 'index.html'), 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing SEO metadata or bilingual content for ${id}`);
}

for (const id of ['pdf-image-watermark', 'video-logo-watermark']) {
  const html = fs.readFileSync(path.join(toolsDir, id, 'index.html'), 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing SEO metadata or bilingual content for ${id}`);
}

for (const id of ['pdf-to-webp', 'images-to-pdf', 'image-to-png', 'image-to-jpg', 'image-to-webp', 'jpg-to-png', 'png-to-jpg', 'jpg-to-webp', 'png-to-webp', 'webp-to-jpg', 'webp-to-png', 'avif-to-jpg', 'avif-to-png', 'bmp-to-png', 'gif-to-png', 'image-to-ico']) {
  const html = fs.readFileSync(path.join(toolsDir, id, 'index.html'), 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing SEO metadata for ${id}`);
}

for (const id of ['pdf-merge']) {
  const html = fs.readFileSync(path.join(toolsDir, id, 'index.html'), 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

for (const id of ['age-calculator', 'prompt-template-builder', 'json-formatter', 'typing-speed-test', 'pdf-to-text', 'pdf-duplicate-pages', 'pdf-bates-numbering', 'pdf-extract-images', 'pdf-extract-attachments', 'pdf-interleave-scans', 'pdf-reverse-pages', 'pdf-extract-odd-pages', 'pdf-extract-even-pages', 'pdf-word-counter', 'xlsx-to-csv', 'image-crop', 'image-dimensions', 'images-to-gif', 'video-trim', 'arabic-english-ocr', 'currency-converter', 'scientific-calculator', 'zip-creator', 'zip-extractor', 'csv-to-tsv', 'tsv-to-csv', 'csv-to-jsonl', 'jsonl-to-csv', 'csv-analyzer', 'csv-validator', 'csv-delimiter-converter', 'csv-transpose', 'csv-to-sql', 'csv-formatter', 'mock-csv', 'csv-missing-values', 'csv-merge-columns', 'csv-split-column', 'csv-cleaner', 'csv-group-summary', 'json-diff', 'json-sort-keys', 'json-minifier', 'area-converter', 'url-cleaner', 'markdown-link-extractor', 'ascii-code-converter', 'css-relative-unit-converter', 'fuel-cost-calculator', 'sqlite-in-clause-generator', 'aspect-ratio-calculator', 'hashtag-extractor', 'json-validator-diagnostics', 'csv-chart']) {
  const file = path.join(toolsDir, id, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`Missing generated page: ${id}`);
  const html = fs.readFileSync(file, 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`)) throw new Error(`Wrong canonical for ${id}`);
  if (!html.includes(`<meta property="og:url" content="${url}" />`)) throw new Error(`Wrong og:url for ${id}`);
  if (!html.includes('<h1 id="tool-title">') || !html.includes('lang="en"')) throw new Error(`Missing no-JS bilingual content for ${id}`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '';
  if (!title || title.includes('BMO Tools - أدوات مجانية للذكاء الاصطناعي والمطورين')) throw new Error(`Generic title remained for ${id}`);
  if (!html.includes(`<script type="application/ld+json" data-bmo-tool-schema>`)) throw new Error(`Missing marked structured data for ${id}`);
  if (/\bhreflang=/.test(html)) throw new Error(`Unexpected language alternates without distinct locale URLs for ${id}`);
}

for (const id of ['csv-to-markdown-table', 'tsv-to-markdown-table', 'markdown-table-to-csv', 'markdown-table-to-tsv', 'csv-select-columns', 'csv-pivot-table', 'srt-to-vtt', 'vtt-to-srt']) {
  const file = path.join(toolsDir, id, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`Missing generated page: ${id}`);
  const html = fs.readFileSync(file, 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

for (const id of ['xlsx-to-jsonl', 'xlsx-to-sql', 'xlsx-export-all-sheets-csv', 'xlsx-deduplicate-rows', 'jsonl-to-xlsx', 'docx-extract-images', 'docx-comments-report', 'pptx-to-text', 'pptx-speaker-notes', 'pptx-extract-images']) {
  const file = path.join(toolsDir, id, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`Missing generated page: ${id}`);
  const html = fs.readFileSync(file, 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

for (const id of ['image-exif-viewer', 'placeholder-image-generator', 'video-custom-resizer', 'video-rotate-flip-custom', 'video-volume-adjuster', 'file-inspector', 'image-color-histogram', 'audio-fade', 'video-pan-zoom']) {
  const file = path.join(toolsDir, id, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`Missing generated page: ${id}`);
  const html = fs.readFileSync(file, 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

for (const id of ['docx-tables-to-csv', 'docx-tables-to-json', 'image-trim-transparent-borders', 'image-alpha-mask', 'image-color-replace', 'audio-to-mono', 'audio-split-stereo', 'audio-silence-finder']) {
  const file = path.join(toolsDir, id, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`Missing generated page: ${id}`);
  const html = fs.readFileSync(file, 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

for (const id of ['image-batch-rotate-angle', 'image-batch-filter', 'image-batch-padding', 'image-batch-rounded-corners', 'image-batch-fill-background', 'image-batch-brightness', 'image-batch-contrast', 'image-batch-saturation', 'image-batch-hue', 'image-batch-blur', 'image-batch-pixelate', 'image-batch-trim-transparent', 'image-batch-remove-metadata', 'image-batch-alpha-mask', 'image-batch-color-replace', 'image-batch-chroma-key', 'image-batch-sharpen', 'image-batch-threshold', 'image-batch-duotone', 'image-batch-posterize', 'image-batch-gamma', 'image-batch-solarize', 'image-batch-emboss', 'image-batch-edge-detection', 'image-batch-film-grain', 'image-batch-photo-filters', 'image-batch-pencil-sketch', 'image-batch-vignette']) {
  const file = path.join(toolsDir, id, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`Missing generated page: ${id}`);
  const html = fs.readFileSync(file, 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

for (const id of ['byte-size-converter', 'text-diff', 'ipv4-subnet-calculator', 'css-clamp-generator', 'url-parser', 'utm-builder', 'color-contrast-checker', 'browser-info', 'break-even-calculator', 'cagr-calculator', 'electricity-cost-calculator', 'freelance-rate-calculator', 'iso-week-number', 'weighted-average-calculator', 'audio-info-statistics', 'audio-waveform-viewer', 'audio-volume-adjuster', 'audio-merger', 'audio-reverser', 'audio-speed-changer', 'audio-silence-remover']) {
  const file = path.join(toolsDir, id, 'index.html');
  if (!fs.existsSync(file)) throw new Error(`Missing generated page: ${id}`);
  const html = fs.readFileSync(file, 'utf8');
  const url = `https://tools.iammo.dev/tools/${id}`;
  if (!html.includes(`<link rel="canonical" href="${url}" />`) || !html.includes('<h1 id="tool-title">') || !html.includes('lang="en"') || !html.includes('data-bmo-tool-schema')) throw new Error(`Missing bilingual SEO metadata for ${id}`);
}

if (vercel.rewrites?.some((rule) => rule.source === '/tools/(.*)')) throw new Error('Catch-all /tools rewrite still present');
if (!vercel.rewrites?.some((rule) => rule.source === '/about' && rule.destination === '/index.html')) throw new Error('About SPA rewrite unexpectedly missing');
console.log(`SEO prerender regression passed: ${generated.length} generated pages match the sitemap.`);
