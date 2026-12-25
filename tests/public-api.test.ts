import assert from 'node:assert/strict';
import http from 'node:http';
import { PDFDocument } from 'pdf-lib';
import handler from '../scripts/api-handler';
import { additionalToolSpecs } from '../client/src/lib/additional-tool-specs';

function listen() {
  const server = http.createServer((req, res) => {
    const vercelResponse = {
      setHeader: (name: string, value: string) => res.setHeader(name, value),
      status: (code: number) => { res.statusCode = code; return vercelResponse; },
      json: (value: unknown) => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(value)); return vercelResponse; },
      send: (value: string) => { res.end(value); return vercelResponse; },
      end: () => { res.end(); return vercelResponse; },
    };
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
    req.on('end', () => {
      const request = req as typeof req & { body?: unknown };
      const raw = Buffer.concat(chunks).toString('utf8');
      if (raw) {
        try { request.body = JSON.parse(raw); } catch { request.body = raw; }
      }
      void handler(request as never, vercelResponse as never);
    });
  });
  return new Promise<{ server: http.Server; port: number }>((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: (server.address() as any).port })));
}
async function request(port: number, path: string, method = 'GET', body?: unknown, forwardedFor = '127.0.0.1') {
  const payload = body === undefined ? undefined : JSON.stringify(body);
  return new Promise<{ status: number; json: any }>((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, path, method, headers: { 'x-forwarded-for': forwardedFor, ...(payload ? { 'content-type': 'application/json', 'content-length': Buffer.byteLength(payload) } : {}) } }, (res) => {
      let data = ''; res.setEncoding('utf8'); res.on('data', (chunk) => data += chunk); res.on('end', () => resolve({ status: res.statusCode || 0, json: JSON.parse(data) }));
    });
    req.on('error', reject); if (payload) req.write(payload); req.end();
  });
}
const { server, port } = await listen();
try {
  let response = await request(port, '/api/v1/capabilities');
  assert.equal(response.status, 200); assert.equal(response.json.api_version, 'v1'); assert.ok(response.json.capabilities.some((item: any) => item.id === 'crypto.sha256'));
  for (const toolId of Object.keys(additionalToolSpecs)) assert.ok(response.json.capabilities.some((item: any) => item.id === toolId), `missing capability ${toolId}`);
  response = await request(port, '/api/v1/tools/text.stats', 'POST', { text: 'مرحبا\nworld' });
  assert.deepEqual(response.json.data, { characters: 11, words: 2, lines: 2, utf8_bytes: 16 });
  response = await request(port, '/api/v1/tools/json.format', 'POST', { value: { ok: true, n: 1 } });
  assert.equal(response.status, 200); assert.match(response.json.data.json, /"ok": true/);
  response = await request(port, '/api/v1/tools/json.validate', 'POST', { text: '{bad' });
  assert.deepEqual(response.json.data, { valid: false, error: 'Input is not valid JSON.' });
  response = await request(port, '/api/v1/tools/crypto.sha256', 'POST', { text: 'hello' });
  assert.equal(response.json.data.digest, '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824');
  response = await request(port, '/api/v1/tools/id.uuid', 'POST', {});
  assert.match(response.json.data.uuid, /^[0-9a-f-]{36}$/);
  response = await request(port, '/api/v1/tools/text.stats', 'POST', { text: 4 });
  assert.equal(response.status, 400); assert.equal(response.json.error.code, 'invalid_input'); assert.ok(!JSON.stringify(response.json).includes('Zod'));
  response = await request(port, '/api/v1/tools/nope', 'POST', {});
  assert.equal(response.status, 404);
  let smokeIndex = 0;
  for (const [toolId, spec] of Object.entries(additionalToolSpecs)) {
    const ip = `198.51.${Math.floor(smokeIndex / 250)}.${(smokeIndex % 250) + 1}`;
    response = await request(port, `/api/v1/tools/${toolId}`, 'POST', { values: spec.smokeValues }, ip);
    assert.equal(response.status, 200, `${toolId}: ${JSON.stringify(response.json)}`);
    assert.ok(Array.isArray(response.json.data?.rows), `${toolId} did not return result rows`);
    assert.equal(response.json.data.execution, 'server', `${toolId} execution marker missing`);
    smokeIndex += 1;
  }

  const capabilities = response = await request(port, '/api/v1/capabilities');
  assert.equal(capabilities.status, 200);
  for (const toolId of ['json-to-xml', 'html-formatter', 'css-minifier', 'sql-formatter', 'qr-code-generator', 'barcode-generator', 'invoice-generator', 'resume-generator', 'currency-converter', 'pdf-page-report', 'pdf-split-pages', 'pdf-extract-pages', 'pdf-delete-pages', 'pdf-reorder-pages', 'pdf-duplicate-pages', 'pdf-add-blank-pages', 'pdf-edit-metadata', 'pdf-clean-metadata', 'pdf-resave', 'pdf-page-numbers', 'pdf-bates-numbering', 'pdf-watermark']) {
    assert.ok(capabilities.json.capabilities.some((item: any) => item.id === toolId), `missing capability ${toolId}`);
  }
  assert.equal(capabilities.json.capabilities.length, 91);
  assert.equal(capabilities.json.limits.max_body_bytes, 512 * 1024);

  response = await request(port, '/api/v1/tools/json-to-xml', 'POST', { values: { text: '{"message":"A&B"}', root: 'root' } }, '192.0.2.101');
  assert.equal(response.status, 200); assert.match(response.json.data.file.content, /A&amp;B/);
  response = await request(port, '/api/v1/tools/html-formatter', 'POST', { values: { text: '<div><b>Hello</b></div>' } }, '192.0.2.102');
  assert.equal(response.status, 200); assert.match(response.json.data.file.content, /<div>/);
  response = await request(port, '/api/v1/tools/css-minifier', 'POST', { values: { text: 'a { color: red; }' } }, '192.0.2.103');
  assert.equal(response.status, 200); assert.match(response.json.data.file.content, /a\{color:red\}/);
  response = await request(port, '/api/v1/tools/sql-formatter', 'POST', { values: { text: 'select id,name from users where id=1' } }, '192.0.2.104');
  assert.equal(response.status, 200); assert.match(response.json.data.file.content, /SELECT/);
  response = await request(port, '/api/v1/tools/qr-code-generator', 'POST', { values: { text: 'https://example.com' } }, '192.0.2.105');
  assert.equal(response.status, 200); assert.match(response.json.data.file.content, /^<svg/);
  response = await request(port, '/api/v1/tools/barcode-generator', 'POST', { values: { text: 'ABC123' } }, '192.0.2.106');
  assert.equal(response.status, 200); assert.match(response.json.data.file.content, /<svg/);
  response = await request(port, '/api/v1/tools/invoice-generator', 'POST', { values: { from: '<script>x</script>', to: 'Buyer', items: '[{"description":"Work","quantity":2,"price":10}]' } }, '192.0.2.107');
  assert.equal(response.status, 200); assert.ok(!response.json.data.file.content.includes('<script>x</script>')); assert.match(response.json.data.file.content, /&lt;script&gt;/);
  response = await request(port, '/api/v1/tools/resume-generator', 'POST', { values: { name: 'Ada', skills: 'TypeScript\nTesting' } }, '192.0.2.108');
  assert.equal(response.status, 200); assert.match(response.json.data.file.content, /TypeScript/);
  response = await request(port, '/api/v1/tools/json-to-xml', 'POST', { values: { text: '{invalid}' } }, '192.0.2.109');
  assert.equal(response.status, 400); assert.equal(response.json.error.code, 'invalid_input');
  response = await request(port, '/api/v1/tools/barcode-generator', 'POST', { values: { text: 'العربية' } }, '192.0.2.110');
  assert.equal(response.status, 400); assert.equal(response.json.error.code, 'invalid_input');

  const originalFetch = globalThis.fetch;
  let requestedRateUrl = '';
  globalThis.fetch = (async (url: string | URL | Request) => {
    requestedRateUrl = String(url);
    return new Response(JSON.stringify({ rate: 1.2, date: '2026-12-22' }), { status: 200, headers: { 'content-type': 'application/json' } });
  }) as typeof fetch;
  try {
    response = await request(port, '/api/v1/tools/currency-converter', 'POST', { amount: 50, from: 'USD', to: 'EUR' }, '192.0.2.111');
    assert.equal(response.status, 200); assert.equal(response.json.data.converted, 60); assert.equal(response.json.data.rate_date, '2026-12-22');
    assert.match(requestedRateUrl, /usd\/eur$/);
  } finally { globalThis.fetch = originalFetch; }
  response = await request(port, '/api/v1/tools/currency-converter', 'POST', { amount: -1, from: 'USD', to: 'EUR' }, '192.0.2.112');
  assert.equal(response.status, 400); assert.equal(response.json.error.code, 'invalid_input');

  const fixture = await PDFDocument.create();
  fixture.addPage([100, 100]); fixture.addPage([200, 200]); fixture.addPage([300, 300]); fixture.setTitle('Fixture PDF');
  const pdfBase64 = Buffer.from(await fixture.save()).toString('base64');
  const pdfRequest = (toolId: string, values: Record<string, unknown>, ip: string) => request(port, `/api/v1/tools/${toolId}`, 'POST', { values: { file_name: 'fixture.pdf', file_base64: pdfBase64, ...values } }, ip);
  response = await pdfRequest('pdf-page-report', {}, '192.0.2.121');
  assert.equal(response.status, 200); assert.equal(response.json.data.page_count, 3); assert.equal(response.json.data.pages[1].width, 200);
  response = await pdfRequest('pdf-split-pages', { pages_per_file: 1 }, '192.0.2.122');
  assert.equal(response.status, 200); assert.equal(response.json.data.files.length, 3);
  response = await pdfRequest('pdf-extract-pages', { pages: [3, 1] }, '192.0.2.123');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getPageCount(), 2);
  response = await pdfRequest('pdf-delete-pages', { pages: [2] }, '192.0.2.124');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getPageCount(), 2);
  response = await pdfRequest('pdf-reorder-pages', { pages: [3, 2, 1] }, '192.0.2.125');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getPageCount(), 3);
  response = await pdfRequest('pdf-duplicate-pages', { copies: 2 }, '192.0.2.135');
  const duplicate = await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'));
  assert.equal(response.status, 200); assert.deepEqual(duplicate.getPages().map((page) => page.getWidth()), [100, 200, 300, 100, 200, 300]);
  response = await pdfRequest('pdf-add-blank-pages', { count: 1, position: 'start' }, '192.0.2.126');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getPageCount(), 4);
  response = await pdfRequest('pdf-edit-metadata', { title: 'Updated title', author: 'Test' }, '192.0.2.127');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getTitle(), 'Updated title');
  response = await pdfRequest('pdf-clean-metadata', {}, '192.0.2.128');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getTitle(), undefined);
  response = await pdfRequest('pdf-resave', {}, '192.0.2.129');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getPageCount(), 3);
  response = await pdfRequest('pdf-page-numbers', { format: 'Page {n}' }, '192.0.2.130');
  assert.equal(response.status, 200);
  response = await pdfRequest('pdf-bates-numbering', { prefix: 'CASE-', start_at: 7, digits: 4, format: '{prefix}{number}' }, '192.0.2.136');
  assert.equal(response.status, 200); assert.equal((await PDFDocument.load(Buffer.from(response.json.data.files[0].base64, 'base64'))).getPageCount(), 3);
  response = await pdfRequest('pdf-watermark', { text: 'DRAFT' }, '192.0.2.131');
  assert.equal(response.status, 200);
  response = await pdfRequest('pdf-extract-pages', { pages: [0] }, '192.0.2.132');
  assert.equal(response.status, 400); assert.equal(response.json.error.code, 'invalid_input');
  response = await request(port, '/api/v1/tools/pdf-page-report', 'POST', { values: { file_base64: '%%%invalid%%%' } }, '192.0.2.133');
  assert.equal(response.status, 400); assert.equal(response.json.error.code, 'invalid_input');
  const oversizedPdf = Buffer.alloc(256 * 1024 + 1).toString('base64');
  response = await request(port, '/api/v1/tools/pdf-page-report', 'POST', { values: { file_base64: oversizedPdf } }, '192.0.2.134');
  assert.equal(response.status, 400); assert.match(response.json.error.message, /256 KiB/);

  response = await request(port, '/api/v1/tools/json-formatter', 'POST', { values: { unexpected: 'x' } }, '203.0.113.1');
  assert.equal(response.status, 400); assert.equal(response.json.error.code, 'invalid_input');
  console.log('public API HTTP contract tests passed');
} finally { server.close(); }
