import assert from 'node:assert/strict';
import {
  buildUtmUrl, calculateBreakEven, calculateCagr, calculateContrast, calculateElectricityCost,
  calculateFreelanceRate, calculateIpv4Subnet, calculateIsoWeek, collectBrowserInfo,
  convertBytes, convertMeasurement, createLineDiff, generateCssClamp, parseUrlDetails,
  runUsefulTool,
} from '../client/src/lib/useful-tool-expansion';

assert.deepEqual(convertBytes(1.5, 'KiB').bytes, 1_536);
assert.equal(convertBytes(1, 'MB').binary.KiB, 976.5625);
assert.throws(() => convertBytes(1e15, 'TiB'), /too large/);

assert.equal(createLineDiff('alpha\nold\nomega', 'alpha\nnew\nomega'), '--- before\n+++ after\n  alpha\n- old\n+ new\n  omega\n');
assert.equal(createLineDiff('', 'one'), '--- before\n+++ after\n- \n+ one\n');
assert.throws(() => createLineDiff('x'.repeat(100_001), ''), /100,000 characters/);

assert.deepEqual(calculateIpv4Subnet('192.168.1.12/24'), {
  input: '192.168.1.12/24', prefixLength: 24, subnetMask: '255.255.255.0', wildcardMask: '0.0.0.255',
  networkAddress: '192.168.1.0', broadcastAddress: '192.168.1.255', totalAddresses: 256, usableHosts: 254,
  firstUsableAddress: '192.168.1.1', lastUsableAddress: '192.168.1.254',
});
assert.equal(calculateIpv4Subnet('10.0.0.1/31').usableHosts, 2);
assert.equal(calculateIpv4Subnet('0.0.0.0/0').broadcastAddress, '255.255.255.255');
assert.throws(() => calculateIpv4Subnet('192.168.1.1/33'), /IPv4 address and prefix/);
assert.throws(() => calculateIpv4Subnet('256.1.1.1/24'), /octet/);

assert.match(generateCssClamp('font-size', 1, 2, 320, 1_440), /^font-size: clamp\(1rem, calc\(.+vw\), 2rem\);/);
assert.throws(() => generateCssClamp('color; background:red', 1, 2, 320, 1_440), /CSS property/);
assert.throws(() => generateCssClamp('font-size', 2, 1, 320, 1_440), /greater/);

const parsedUrl = parseUrlDetails('https://example.com/path?a=1&a=2#section');
assert.deepEqual(parsedUrl.query, [{ name: 'a', value: '1' }, { name: 'a', value: '2' }]);
assert.equal(parsedUrl.origin, 'https://example.com');
assert.throws(() => parseUrlDetails('javascript:alert(1)'), /HTTP or HTTPS/);
const utm = new URL(buildUtmUrl({ url: 'https://example.com/?utm_source=old&keep=yes', source: 'newsletter', medium: 'email', campaign: 'winter sale', content: '', term: '' }).trim());
assert.equal(utm.searchParams.get('utm_source'), 'newsletter');
assert.equal(utm.searchParams.get('utm_campaign'), 'winter sale');
assert.equal(utm.searchParams.get('keep'), 'yes');
assert.throws(() => buildUtmUrl({ url: 'https://example.com', source: '', medium: 'email', campaign: 'x' }), /source is required/);

assert.deepEqual(calculateContrast('#000000', '#ffffff'), {
  textColor: '#000000', backgroundColor: '#ffffff', ratio: 21,
  normalTextAA: true, largeTextAA: true, normalTextAAA: true, largeTextAAA: true,
});
assert.equal(calculateContrast('#777777', '#ffffff').normalTextAA, false);
assert.throws(() => calculateContrast('red', '#fff'), /Invalid color/);

const browserInfo = collectBrowserInfo({ userAgent: 'test-agent', language: 'en', languages: ['en', 'ar'], platform: 'test', onLine: true, cookieEnabled: true, hardwareConcurrency: 8, deviceMemory: 4 }, { width: 1280, height: 720, colorDepth: 24 }, 'Africa/Cairo', true);
assert.equal(browserInfo.screen.width, 1280);
assert.equal(browserInfo.deviceMemoryGiB, 4);
assert.equal(browserInfo.timeZone, 'Africa/Cairo');

assert.equal(calculateBreakEven(10_000, 100, 60, 300).breakEvenUnits, 250);
assert.equal(calculateBreakEven(10_000, 100, 60, 300).targetProfit, 2_000);
assert.throws(() => calculateBreakEven(100, 50, 50, 1), /price must exceed/);
assert.ok(Math.abs(calculateCagr(100, 200, 10).annualGrowthPercent - 7.177346) < 0.00001);
assert.throws(() => calculateCagr(0, 200, 10), /greater than zero/);
assert.equal(calculateElectricityCost(1_500, 4, 30, 0.5, 1).estimatedCost, 90);
assert.throws(() => calculateElectricityCost(1_500, 25, 30, 0.5, 1), /24 hours/);
const freelance = calculateFreelanceRate(60_000, 12_000, 20, 20, 48);
assert.equal(freelance.requiredAnnualRevenue, 87_000);
assert.equal(freelance.minimumHourlyRate, 90.625);

assert.equal(calculateIsoWeek('2021-01-01').week, 53);
assert.equal(calculateIsoWeek('2021-01-01').isoYear, 2020);
assert.equal(calculateIsoWeek('2021-01-04').week, 1);
assert.throws(() => calculateIsoWeek('2025-02-30'), /valid calendar date/);
assert.equal(convertMeasurement(1, 'kg', 'g').result, 1_000);
assert.equal(convertMeasurement(0, 'C', 'F').result, 32);
assert.throws(() => convertMeasurement(10, 'kg', 'l'), /matching mass/);
assert.throws(() => convertMeasurement(-300, 'C', 'K'), /absolute zero/);

const weightedResult = runUsefulTool({ id: 'weighted-average', op: 'weightedAverage' }, { items: '10,1\n20,3' });
const weighted = JSON.parse(await weightedResult.files[0].blob.text());
assert.equal(weighted.weightedAverage, 17.5);
assert.throws(() => runUsefulTool({ id: 'weighted-average', op: 'weightedAverage' }, { items: '10,0' }), /total weight/);
const resultNames: Record<string, { id: string; op: string; values: Record<string, string> }> = {
  bytes: { id: 'bytes-converter', op: 'bytesConverter', values: { value: '1.5', unit: 'KiB' } },
  subnet: { id: 'subnet-calculator', op: 'subnetCalculator', values: { cidr: '192.168.1.1/24' } },
  clamp: { id: 'css-clamp-generator', op: 'cssClamp', values: { property: 'font-size', minRem: '1', maxRem: '2', minViewportPx: '320', maxViewportPx: '1440' } },
  parser: { id: 'url-parser', op: 'urlParser', values: { url: 'https://example.com/' } },
  contrast: { id: 'color-contrast-checker', op: 'contrastChecker', values: { textColor: '#000000', backgroundColor: '#ffffff' } },
  browser: { id: 'browser-info', op: 'browserInfo', values: {} },
  breakEven: { id: 'break-even-calculator', op: 'breakEven', values: { fixedCosts: '10000', pricePerUnit: '100', variableCostPerUnit: '60', targetUnits: '250' } },
  cagr: { id: 'cagr-calculator', op: 'cagr', values: { beginningValue: '100', endingValue: '200', years: '10' } },
  electricity: { id: 'electricity-cost-calculator', op: 'electricityCost', values: { watts: '1500', hoursPerDay: '4', days: '30', ratePerKwh: '0.5', quantity: '1' } },
  freelance: { id: 'freelance-rate-calculator', op: 'freelanceRate', values: { annualIncome: '60000', annualExpenses: '12000', taxReservePercent: '20', billableHoursPerWeek: '20', workWeeks: '48' } },
  week: { id: 'week-number', op: 'weekNumber', values: { date: '2021-01-01' } },
};
for (const [name, item] of Object.entries(resultNames)) {
  const output = runUsefulTool(item, item.values);
  assert.equal(output.files.length, 1, `${name} should produce one file`);
  assert.ok(output.files[0].blob.size > 0, `${name} output should not be empty`);
}
assert.equal(runUsefulTool({ id: 'text-diff', op: 'textDiff' }, { leftText: 'a', rightText: 'b' }).files[0].name, 'text-diff.txt');
assert.equal(runUsefulTool({ id: 'utm-builder', op: 'utmBuilder' }, { url: 'https://example.com', source: 'x', medium: 'y', campaign: 'z' }).files[0].name, 'utm-link.txt');

console.log('useful-tool-expansion: passed 14 utility operation tests and validation cases');
