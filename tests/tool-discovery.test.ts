import assert from 'node:assert/strict';
import { Circle } from 'lucide-react';
import { filterAndRankTools } from '../client/src/lib/tool-discovery';
import type { ToolItem } from '../client/src/components/tool-card';

const tools: ToolItem[] = [
  { id: 'api-request-builder', titleKey: 'api.title', descKey: 'api.desc', icon: Circle, color: 'blue', category: 'developer', searchTerms: ['JSON request body'] },
  { id: 'csv-to-json', titleKey: 'csv-json.title', descKey: 'csv-json.desc', icon: Circle, color: 'teal', category: 'developer', searchTerms: ['CSV converter'] },
  { id: 'json-formatter', titleKey: 'json.title', descKey: 'json.desc', icon: Circle, color: 'indigo', category: 'developer', searchTerms: ['pretty print'] },
  { id: 'text-counter', titleKey: 'counter.title', descKey: 'counter.desc', icon: Circle, color: 'rose', category: 'text', searchTerms: ['word count'] },
];

const copy: Record<string, { ar: string; en: string }> = {
  'api.title': { ar: 'منشئ طلب API', en: 'API Request Builder' },
  'api.desc': { ar: 'أنشئ طلبًا بجسم JSON', en: 'Build a request with a JSON body' },
  'csv-json.title': { ar: 'تحويل CSV إلى JSON', en: 'CSV to JSON Converter' },
  'csv-json.desc': { ar: 'حوّل جدولًا إلى JSON', en: 'Convert a table to JSON' },
  'json.title': { ar: 'منسق JSON', en: 'JSON Formatter' },
  'json.desc': { ar: 'نسّق بيانات JSON المقروءة', en: 'Format readable JSON data' },
  'counter.title': { ar: 'عداد الكلمات', en: 'Word Counter' },
  'counter.desc': { ar: 'احسب الكلمات في النص', en: 'Count words in text' },
  'category.developer': { ar: 'المطور', en: 'Developer' },
  'category.text': { ar: 'نصوص', en: 'Text' },
};
const translate = (language: 'ar' | 'en', key: string) => copy[key]?.[language] ?? key;
const options = (overrides: Partial<Parameters<typeof filterAndRankTools>[1]> = {}) => ({
  query: '',
  activeCategory: 'all',
  favoritesOnly: false,
  favorites: [],
  translate,
  ...overrides,
});

assert.deepEqual(filterAndRankTools(tools, options()).map((tool) => tool.id), tools.map((tool) => tool.id), 'empty search preserves catalog order');
assert.deepEqual(filterAndRankTools(tools, options({ query: 'json' })).map((tool) => tool.id), [
  'json-formatter', 'csv-to-json', 'api-request-builder',
], 'title matches rank before search-term and description matches');
assert.equal(filterAndRankTools(tools, options({ query: 'مُنَسِّق' }))[0]?.id, 'json-formatter', 'Arabic diacritics are ignored');
assert.deepEqual(filterAndRankTools(tools, options({ activeCategory: 'developer', favoritesOnly: true, favorites: ['csv-to-json', 'json-formatter'] })).map((tool) => tool.id), [
  'csv-to-json', 'json-formatter',
], 'category and favorites filters are preserved');

console.log('Tool discovery regressions passed.');
