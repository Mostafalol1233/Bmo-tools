import fs from 'node:fs';
import path from 'node:path';
import { tools } from '../client/src/pages/home.tsx';
import { translateForLanguage } from '../client/src/contexts/LanguageContext.tsx';

const siteUrl = 'https://tools.iammo.dev';
const outputRoot = path.resolve('dist/public');
const shellPath = path.join(outputRoot, 'index.html');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function replaceAttribute(html: string, selector: RegExp, value: string): string {
  if (!selector.test(html)) throw new Error(`Expected shell marker was not found: ${selector}`);
  return html.replace(selector, `$1${escapeHtml(value)}$3`);
}

function jsonForHtml(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

if (!fs.existsSync(shellPath)) throw new Error(`Vite shell not found: ${shellPath}`);
const shell = fs.readFileSync(shellPath, 'utf8');
const seen = new Set<string>();

for (const tool of tools) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tool.id)) throw new Error(`Unsafe tool id: ${tool.id}`);
  if (seen.has(tool.id)) throw new Error(`Duplicate tool id: ${tool.id}`);
  seen.add(tool.id);

  const titleAr = translateForLanguage('ar', tool.titleKey);
  const titleEn = translateForLanguage('en', tool.titleKey);
  const descriptionAr = translateForLanguage('ar', tool.descKey);
  const descriptionEn = translateForLanguage('en', tool.descKey);
  for (const [key, value] of [[tool.titleKey, titleAr], [tool.titleKey, titleEn], [tool.descKey, descriptionAr], [tool.descKey, descriptionEn]] as const) {
    if (!value || value === key) throw new Error(`Missing translation for ${tool.id}: ${key}`);
  }

  const url = `${siteUrl}/tools/${tool.id}`;
  const title = `${titleAr} | ${titleEn} | BMO Tools`;
  const description = `${descriptionAr} ${descriptionEn}`;
  const keywords = `${titleAr}, ${titleEn}, ${tool.id}, BMO Tools, free online tool`;
  const categoryAr = translateForLanguage('ar', `category.${tool.category}`);
  const categoryEn = translateForLanguage('en', `category.${tool.category}`);
  const root = `<main class="seo-tool-page" aria-labelledby="tool-title" dir="rtl">\n` +
    `  <p class="seo-tool-category">${escapeHtml(categoryAr)} · ${escapeHtml(categoryEn)}</p>\n` +
    `  <h1 id="tool-title">${escapeHtml(titleAr)}</h1>\n` +
    `  <p>${escapeHtml(descriptionAr)}</p>\n` +
    `  <section lang="en" dir="ltr" aria-label="English description">\n` +
    `    <h2>${escapeHtml(titleEn)}</h2>\n` +
    `    <p>${escapeHtml(descriptionEn)}</p>\n` +
    `  </section>\n` +
    `  <p><a href="${escapeHtml(url)}">${escapeHtml(titleEn)} — Open the interactive tool</a></p>\n` +
    `  <p class="seo-tool-note">تتم المعالجة في المتصفح، وقد تحتاج بعض الأدوات إلى اتصال لتحميل النماذج أو البيانات. Processing happens in your browser; some tools may need a connection to load models or data.</p>\n` +
    `</main>`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: titleEn,
    alternateName: titleAr,
    description: descriptionEn,
    url,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage: ['ar', 'en'],
  };

  let html = shell;
  html = html.replace(/<html\s+lang="[^"]*"\s+dir="[^"]*">/, '<html lang="ar" dir="rtl">');
  html = replaceAttribute(html, /(<title>)([^<]*)(<\/title>)/, title);
  html = replaceAttribute(html, /(<meta name="description" content=")([^"]*)("\s*\/?>)/, description);
  html = replaceAttribute(html, /(<meta name="keywords" content=")([^"]*)("\s*\/?>)/, keywords);
  html = replaceAttribute(html, /(<meta property="og:title" content=")([^"]*)("\s*\/?>)/, title);
  html = replaceAttribute(html, /(<meta property="og:description" content=")([^"]*)("\s*\/?>)/, description);
  html = replaceAttribute(html, /(<meta property="og:url" content=")([^"]*)("\s*\/?>)/, url);
  html = replaceAttribute(html, /(<meta name="twitter:title" content=")([^"]*)("\s*\/?>)/, title);
  html = replaceAttribute(html, /(<meta name="twitter:description" content=")([^"]*)("\s*\/?>)/, description);
  html = html.replace(/(<link rel="canonical" href=")([^"]*)("\s*\/?>)/, `$1${url}$3`);
  html = html.replace('</head>', `  <script type="application/ld+json" data-bmo-tool-schema>${jsonForHtml(schema)}</script>\n</head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${root}</div>`);

  const pageDir = path.join(outputRoot, 'tools', tool.id);
  fs.mkdirSync(pageDir, { recursive: true });
  fs.writeFileSync(path.join(pageDir, 'index.html'), html);
}

if (seen.size !== 450) throw new Error(`Expected 450 tool routes, found ${seen.size}`);

const sitemapUrls = [
  `${siteUrl}/`,
  `${siteUrl}/about`,
  `${siteUrl}/linktree`,
  ...tools.map((tool) => `${siteUrl}/tools/${tool.id}`),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemapUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.resolve('client/public/sitemap.xml'), sitemap);
fs.writeFileSync(path.join(outputRoot, 'sitemap.xml'), sitemap);

console.log(`Prerendered ${seen.size} bilingual tool pages and wrote a ${sitemapUrls.length}-URL sitemap.`);
