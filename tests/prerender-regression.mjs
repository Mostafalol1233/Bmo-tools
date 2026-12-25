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
if (generated.length !== 233) throw new Error(`Expected 233 generated tools, found ${generated.length}`);
if (generated.length !== sitemapTools.length) throw new Error(`Generated ${generated.length} tools, sitemap lists ${sitemapTools.length}`);
if (generated.join('\n') !== sitemapTools.join('\n')) throw new Error('Generated tool ids do not exactly match sitemap tool ids');

for (const id of ['age-calculator', 'prompt-template-builder', 'json-formatter', 'typing-speed-test', 'pdf-to-text', 'pdf-duplicate-pages', 'pdf-bates-numbering', 'xlsx-to-csv', 'image-crop', 'video-trim', 'arabic-english-ocr', 'currency-converter', 'scientific-calculator', 'zip-creator', 'zip-extractor']) {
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

if (vercel.rewrites?.some((rule) => rule.source === '/tools/(.*)')) throw new Error('Catch-all /tools rewrite still present');
if (!vercel.rewrites?.some((rule) => rule.source === '/about' && rule.destination === '/index.html')) throw new Error('About SPA rewrite unexpectedly missing');
console.log(`SEO prerender regression passed: ${generated.length} generated pages match the sitemap.`);
