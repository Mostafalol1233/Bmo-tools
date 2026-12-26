import assert from 'node:assert/strict';
import { escapePdfHtmlText, renderPdfPagesAsHtml } from '../client/src/lib/second-tools/pdf.ts';

assert.equal(
  escapePdfHtmlText(`<script>alert("x") & 'y'</script>`),
  '&lt;script&gt;alert(&quot;x&quot;) &amp; &#39;y&#39;&lt;/script&gt;',
);

const html = renderPdfPagesAsHtml(['Hello\nشرق & <tag>', `"quoted" and 'apostrophe'`]);
assert.ok(html.startsWith('<!doctype html>'));
assert.ok(html.includes('<meta charset="utf-8">'));
assert.equal((html.match(/<section\b/g) ?? []).length, 2, 'each source page gets one section');
assert.ok(html.includes('<h2 id="page-1">Page 1</h2>'));
assert.ok(html.includes('<pre>Hello\nشرق &amp; &lt;tag&gt;</pre>'), 'text layout and Unicode survive in a safe text node');
assert.ok(!html.includes('<script>'));
assert.ok(html.includes('&quot;quoted&quot; and &#39;apostrophe&#39;'));

console.log('pdf-html: all assertions passed');
