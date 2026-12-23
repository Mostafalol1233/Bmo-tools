import type { VercelRequest, VercelResponse } from '@vercel/node';
import { secondToolIds } from '../client/src/lib/second-tool-catalog';
import { publicApi } from '../api/public-api';

const legacyToolIds = [
  'age-calculator', 'date-converter', 'bmi-calculator', 'percentage-calculator', 'random-generator', 'countdown-timer',
  'date-difference', 'tax-calculator', 'sqrt-calculator', 'gpa-calculator', 'unit-converter', 'password-generator',
  'text-encoder', 'color-palette', 'discount-calculator', 'tip-calculator', 'loan-calculator', 'compound-interest',
  'salary-calculator', 'text-counter', 'case-converter', 'average-calculator', 'date-calculator', 'percentage-change',
  'pdf-toolkit', 'prompt-template-builder', 'system-prompt-builder', 'prompt-variable-checker', 'prompt-diff', 'prompt-linter',
  'prompt-token-estimator', 'context-window-planner', 'llm-cost-estimator', 'chat-payload-builder', 'tool-schema-builder',
  'tool-call-payload-builder', 'json-schema-validator', 'json-schema-generator', 'jsonl-dataset-validator', 'fine-tune-jsonl-builder',
  'rag-chunking-tool', 'embedding-similarity', 'transcript-to-chat-json', 'batch-prompt-splitter', 'retrieval-context-builder',
  'eval-dataset-builder', 'eval-rubric-builder', 'agent-workflow-builder', 'mcp-config-builder', 'openapi-endpoint-explorer',
  'api-request-builder', 'response-json-extractor', 'secret-redactor', 'model-output-comparator', 'tool-schema-validator',
  'prompt-dataset-cleaner', 'agent-task-decomposer', 'json-schema-to-typescript', 'chat-payload-converter', 'embedding-vector-inspector',
  'json-formatter', 'json-to-csv', 'csv-to-json', 'url-encoder-decoder', 'html-escape-unescape', 'markdown-table-maker',
  'slug-generator', 'sort-lines', 'dedupe-lines', 'whitespace-cleaner', 'find-replace', 'email-extractor', 'url-extractor',
  'regex-tester', 'word-frequency', 'unicode-inspector', 'character-frequency', 'lorem-ipsum-generator', 'uuid-generator',
  'sha256-hash', 'jwt-decoder', 'env-file-validator', 'api-response-flattener', 'xml-formatter', 'cron-expression-explainer',
  'unit-price-comparator', 'business-days-calculator', 'unix-timestamp-converter', 'timezone-converter', 'image-resizer',
  'image-compressor', 'image-format-converter', 'image-color-sampler', 'image-palette-extractor', 'favicon-maker',
  'image-metadata-cleaner', 'image-data-url-builder', 'pomodoro-timer', 'stopwatch', 'typing-speed-test',
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, X-Request-Id');

  const { pathname } = new URL(req.url || '/', `https://${req.headers.host || 'localhost'}`);
  if (pathname.startsWith('/api/v1')) return publicApi(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (pathname === '/api/health') {
    return res.status(200).json({ status: 'ok', timestamp: new Date().toISOString(), service: 'BMO Tools API', api_version: 'v1' });
  }

  if (pathname === '/robots.txt' || pathname === '/robots' || pathname === '/api/robots') {
    const robotsTxt = `User-agent: *\nAllow: /\n\n# Crawl-delay for polite crawling\nCrawl-delay: 1\n\n# Block access to API endpoints and admin routes\nDisallow: /api/\nDisallow: /_next/\nDisallow: /admin/\n\n# Allow all tool routes\nAllow: /tools/\n\n# Sitemap location\nSitemap: https://${req.headers.host || 'tools.iammo.dev'}/sitemap.xml\n\n# Host specification\nHost: https://${req.headers.host || 'tools.iammo.dev'}`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send(robotsTxt);
  }

  if (pathname === '/sitemap.xml' || pathname === '/sitemap' || pathname === '/api/sitemap') {
    const baseUrl = 'https://tools.iammo.dev';
    const currentDate = new Date().toISOString().split('T')[0];
    const toolIds = [...new Set([...legacyToolIds, ...secondToolIds])];
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">\n` +
      [`${baseUrl}/`, `${baseUrl}/about`, `${baseUrl}/linktree`, ...toolIds.map((id) => `${baseUrl}/tools/${id}`)]
        .map((url) => `  <url><loc>${url}</loc><lastmod>${currentDate}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`)
        .join('\n') + '\n</urlset>\n';
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    return res.status(200).send(sitemap);
  }

  return res.status(404).json({ error: 'API endpoint not found' });
}
