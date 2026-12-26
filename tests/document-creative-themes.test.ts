import assert from 'node:assert/strict';
import { invoiceGenerator, resumeGenerator } from '../client/src/lib/next-tools/developer-generators';
import { secondTools } from '../client/src/lib/second-tool-catalog';

const themes = {
  ocean: { primary: '#2563eb', border: '#bfdbfe' },
  forest: { primary: '#047857', border: '#a7f3d0' },
  rose: { primary: '#be123c', border: '#fecdd3' },
} as const;

for (const [theme, colors] of Object.entries(themes)) {
  const invoice = invoiceGenerator({ theme, items: '[]' });
  const resume = resumeGenerator({ theme });
  assert.ok(invoice.includes(`border-top:8px solid ${colors.primary}`), `invoice uses ${theme} accent`);
  assert.ok(invoice.includes(`border-bottom:1px solid ${colors.border}`), `invoice uses ${theme} table border`);
  assert.ok(resume.includes(`border-top:8px solid ${colors.primary}`), `resume uses ${theme} accent`);
  assert.ok(resume.includes(`border-bottom:2px solid ${colors.border}`), `resume uses ${theme} heading rule`);
}

const invoiceTool = secondTools.find((tool) => tool.op === 'invoiceGenerator');
const resumeTool = secondTools.find((tool) => tool.op === 'resumeGenerator');
assert.equal(invoiceTool?.fields.find((field) => field.key === 'theme')?.defaultValue, 'ocean');
assert.equal(resumeTool?.fields.find((field) => field.key === 'theme')?.defaultValue, 'ocean');

const unknownTheme = invoiceGenerator({ theme: '</style><script>alert(1)</script>', items: '[]' });
assert.ok(unknownTheme.includes('border-top:8px solid #2563eb'), 'unknown theme falls back to the safe default');
assert.doesNotMatch(unknownTheme, /<script>alert\(1\)<\/script>/, 'theme input cannot inject markup');

console.log('Document creative theme regressions passed.');
