import { outputText, type RunResult } from './second-tools/common';

type UtilityTool = { id: string; op: string };

type BrowserLike = {
  userAgent?: string;
  language?: string;
  languages?: readonly string[];
  platform?: string;
  onLine?: boolean;
  cookieEnabled?: boolean;
  hardwareConcurrency?: number;
  deviceMemory?: number;
};

type ScreenLike = { width?: number; height?: number; colorDepth?: number };

function required(values: Record<string, string>, key: string, label: string, maxLength = 100_000): string {
  const value = (values[key] ?? '').trim();
  if (!value) throw new Error(`${label} is required.`);
  if (value.length > maxLength) throw new Error(`${label} must be no longer than ${maxLength.toLocaleString()} characters.`);
  return value;
}

function finiteNumber(values: Record<string, string>, key: string, label: string, min = -Number.MAX_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER): number {
  const raw = values[key];
  const value = raw === undefined || raw.trim() === '' ? NaN : Number(raw);
  if (!Number.isFinite(value) || value < min || value > max) throw new Error(`${label} must be a finite number from ${min} to ${max}.`);
  return value;
}

function jsonResult(name: string, value: unknown, summary: string): RunResult {
  return { files: [outputText(name, `${JSON.stringify(value, null, 2)}\n`, 'application/json;charset=utf-8')], summary };
}

function parseDateOnly(value: string, label: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error(`${label} must use YYYY-MM-DD format.`);
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1000 || year > 9999) throw new Error(`${label} year must be from 1000 to 9999.`);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) throw new Error(`${label} is not a valid calendar date.`);
  return date;
}

export function calculateIsoWeek(dateText: string): { date: string; isoYear: number; week: number } {
  const date = parseDateOnly(dateText, 'Date');
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const isoYear = date.getUTCFullYear();
  const firstThursday = new Date(Date.UTC(isoYear, 0, 4));
  firstThursday.setUTCDate(firstThursday.getUTCDate() + 4 - (firstThursday.getUTCDay() || 7));
  const week = 1 + Math.round((date.getTime() - firstThursday.getTime()) / (7 * 86_400_000));
  return { date: dateText, isoYear, week };
}

export function convertBytes(value: number, unit: string) {
  const factors: Record<string, number> = { B: 1, KB: 1_000, MB: 1_000_000, GB: 1_000_000_000, TB: 1_000_000_000_000, KiB: 1_024, MiB: 1_048_576, GiB: 1_073_741_824, TiB: 1_099_511_627_776 };
  const factor = factors[unit];
  if (!Number.isFinite(value) || value < 0 || !factor) throw new Error('Choose a non-negative value and a supported byte unit.');
  const bytes = value * factor;
  if (!Number.isFinite(bytes) || bytes > Number.MAX_SAFE_INTEGER) throw new Error('The converted byte count is too large to represent exactly.');
  return { input: value, unit, bytes, decimal: { KB: bytes / 1_000, MB: bytes / 1_000_000, GB: bytes / 1_000_000_000 }, binary: { KiB: bytes / 1_024, MiB: bytes / 1_048_576, GiB: bytes / 1_073_741_824 } };
}

export function createLineDiff(leftText: string, rightText: string): string {
  if (leftText.length > 100_000 || rightText.length > 100_000) throw new Error('Each text is limited to 100,000 characters.');
  const left = leftText.replace(/\r\n?/g, '\n').split('\n');
  const right = rightText.replace(/\r\n?/g, '\n').split('\n');
  if (left.length * right.length > 1_500_000) throw new Error('The comparison is too large. Reduce each text to fewer than about 1,200 lines.');
  const table = Array.from({ length: left.length + 1 }, () => new Uint16Array(right.length + 1));
  for (let i = left.length - 1; i >= 0; i -= 1) {
    for (let j = right.length - 1; j >= 0; j -= 1) {
      table[i][j] = left[i] === right[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const lines: string[] = [];
  let i = 0; let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] === right[j]) { lines.push(`  ${left[i]}`); i += 1; j += 1; }
    else if (table[i + 1][j] >= table[i][j + 1]) { lines.push(`- ${left[i]}`); i += 1; }
    else { lines.push(`+ ${right[j]}`); j += 1; }
  }
  while (i < left.length) lines.push(`- ${left[i++]}`);
  while (j < right.length) lines.push(`+ ${right[j++]}`);
  return `--- before\n+++ after\n${lines.join('\n')}\n`;
}

export function calculateIpv4Subnet(cidrText: string) {
  const match = cidrText.trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})\/(\d|[12]\d|3[0-2])$/);
  if (!match) throw new Error('Enter an IPv4 address and prefix, for example 192.168.1.10/24.');
  const octets = match[1].split('.').map(Number);
  if (octets.some((part) => part < 0 || part > 255)) throw new Error('Each IPv4 octet must be from 0 to 255.');
  const prefix = Number(match[2]);
  const toInt = (parts: number[]) => (((parts[0] * 256 + parts[1]) * 256 + parts[2]) * 256 + parts[3]) >>> 0;
  const toIp = (value: number) => [value >>> 24, (value >>> 16) & 255, (value >>> 8) & 255, value & 255].join('.');
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const address = toInt(octets);
  const network = (address & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const totalAddresses = 2 ** (32 - prefix);
  const usableHosts = prefix === 32 ? 1 : prefix === 31 ? 2 : Math.max(0, totalAddresses - 2);
  return {
    input: cidrText.trim(), prefixLength: prefix, subnetMask: toIp(mask), wildcardMask: toIp((~mask) >>> 0),
    networkAddress: toIp(network), broadcastAddress: toIp(broadcast), totalAddresses, usableHosts,
    firstUsableAddress: prefix >= 31 ? toIp(network) : toIp(network + 1),
    lastUsableAddress: prefix >= 31 ? toIp(broadcast) : toIp(broadcast - 1),
  };
}

export function generateCssClamp(property: string, minRem: number, maxRem: number, minViewportPx: number, maxViewportPx: number): string {
  if (!/^-?[a-z][a-z0-9-]*$/i.test(property.trim())) throw new Error('Enter a valid CSS property name.');
  if (![minRem, maxRem, minViewportPx, maxViewportPx].every(Number.isFinite) || minRem < 0 || maxRem <= minRem || minViewportPx < 1 || maxViewportPx <= minViewportPx) {
    throw new Error('Maximum size and viewport width must be greater than their minimum values.');
  }
  const slope = (maxRem - minRem) * 100 / (maxViewportPx - minViewportPx);
  const intercept = minRem - slope * minViewportPx / 100;
  const trim = (value: number) => Number(value.toFixed(4)).toString();
  return `${property.trim()}: clamp(${trim(minRem)}rem, calc(${trim(intercept)}rem + ${trim(slope)}vw), ${trim(maxRem)}rem);\n`;
}

function parseHttpUrl(raw: string, label = 'URL'): URL {
  if (raw.length > 8_192) throw new Error(`${label} is limited to 8,192 characters.`);
  let url: URL;
  try { url = new URL(raw); } catch { throw new Error(`Enter a complete HTTP or HTTPS ${label.toLowerCase()}.`); }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error(`${label} must use HTTP or HTTPS.`);
  return url;
}

export function parseUrlDetails(raw: string) {
  const url = parseHttpUrl(raw);
  const query = [...url.searchParams.entries()].map(([name, value]) => ({ name, value }));
  return {
    href: url.href, protocol: url.protocol, origin: url.origin, host: url.host, hostname: url.hostname, port: url.port,
    pathname: url.pathname, query, fragment: url.hash, hasEmbeddedCredentials: Boolean(url.username || url.password),
  };
}

export function buildUtmUrl(values: { url: string; source: string; medium: string; campaign: string; content?: string; term?: string }): string {
  const url = parseHttpUrl(values.url, 'destination URL');
  for (const key of ['source', 'medium', 'campaign'] as const) if (!values[key]?.trim()) throw new Error(`UTM ${key} is required.`);
  const entries = [['utm_source', values.source], ['utm_medium', values.medium], ['utm_campaign', values.campaign], ['utm_content', values.content ?? ''], ['utm_term', values.term ?? '']] as const;
  for (const [key, value] of entries) {
    if (value.trim()) url.searchParams.set(key, value.trim());
    else url.searchParams.delete(key);
  }
  return `${url.href}\n`;
}

function rgb(hex: string): [number, number, number] {
  const value = hex.trim();
  const match = value.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) throw new Error(`Invalid color: ${hex}. Use #RGB or #RRGGBB.`);
  const raw = match[1].length === 3 ? [...match[1]].map((char) => char + char).join('') : match[1];
  return [0, 2, 4].map((offset) => parseInt(raw.slice(offset, offset + 2), 16)) as [number, number, number];
}

function relativeLuminance(color: [number, number, number]): number {
  const linear = color.map((channel) => {
    const s = channel / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

export function calculateContrast(textColor: string, backgroundColor: string) {
  const first = relativeLuminance(rgb(textColor)); const second = relativeLuminance(rgb(backgroundColor));
  const ratio = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
  return { textColor, backgroundColor, ratio: Number(ratio.toFixed(2)), normalTextAA: ratio >= 4.5, largeTextAA: ratio >= 3, normalTextAAA: ratio >= 7, largeTextAAA: ratio >= 4.5 };
}

export function collectBrowserInfo(navigatorInfo: BrowserLike, screenInfo: ScreenLike, timeZone: string, secureContext: boolean) {
  return {
    userAgent: navigatorInfo.userAgent ?? '', language: navigatorInfo.language ?? '', languages: navigatorInfo.languages ?? [],
    platform: navigatorInfo.platform ?? '', online: navigatorInfo.onLine ?? null, cookiesEnabled: navigatorInfo.cookieEnabled ?? null,
    hardwareConcurrency: navigatorInfo.hardwareConcurrency ?? null, deviceMemoryGiB: navigatorInfo.deviceMemory ?? null,
    screen: { width: screenInfo.width ?? null, height: screenInfo.height ?? null, colorDepth: screenInfo.colorDepth ?? null },
    timeZone, secureContext,
  };
}

export function calculateBreakEven(fixedCosts: number, pricePerUnit: number, variableCostPerUnit: number, targetUnits: number) {
  if (fixedCosts < 0 || pricePerUnit <= variableCostPerUnit || variableCostPerUnit < 0 || targetUnits < 0) throw new Error('Fixed costs and variable costs cannot be negative; price must exceed variable cost.');
  const contribution = pricePerUnit - variableCostPerUnit;
  const units = Math.ceil(fixedCosts / contribution);
  return { fixedCosts, pricePerUnit, variableCostPerUnit, contributionPerUnit: contribution, breakEvenUnits: units, breakEvenRevenue: units * pricePerUnit, targetUnits, targetProfit: targetUnits * contribution - fixedCosts };
}

export function calculateCagr(beginningValue: number, endingValue: number, years: number) {
  if (beginningValue <= 0 || endingValue <= 0 || years <= 0) throw new Error('Beginning value, ending value and years must all be greater than zero.');
  const rate = (endingValue / beginningValue) ** (1 / years) - 1;
  return { beginningValue, endingValue, years, annualGrowthRate: rate, annualGrowthPercent: rate * 100 };
}

export function calculateElectricityCost(watts: number, hoursPerDay: number, days: number, ratePerKwh: number, quantity: number) {
  if ([watts, hoursPerDay, days, ratePerKwh, quantity].some((value) => value < 0) || watts === 0 || hoursPerDay > 24 || days > 366 || quantity === 0) {
    throw new Error('Use non-negative values; power and quantity must be above zero, with at most 24 hours per day and 366 days.');
  }
  const kwh = watts * hoursPerDay * days * quantity / 1_000;
  return { wattsEach: watts, quantity, hoursPerDay, days, energyKwh: kwh, ratePerKwh, estimatedCost: kwh * ratePerKwh };
}

export function calculateFreelanceRate(annualIncome: number, annualExpenses: number, taxReservePercent: number, billableHoursPerWeek: number, workWeeks: number) {
  if (annualIncome < 0 || annualExpenses < 0 || taxReservePercent < 0 || taxReservePercent >= 100 || billableHoursPerWeek <= 0 || billableHoursPerWeek > 168 || workWeeks <= 0 || workWeeks > 52) {
    throw new Error('Use non-negative income and expenses, a tax reserve under 100%, positive billable hours, and 1–52 work weeks.');
  }
  const netFactor = 1 - taxReservePercent / 100;
  const requiredRevenue = annualExpenses + annualIncome / netFactor;
  const annualBillableHours = billableHoursPerWeek * workWeeks;
  const hourlyRate = requiredRevenue / annualBillableHours;
  return { annualIncomeGoal: annualIncome, annualBusinessExpenses: annualExpenses, taxReservePercent, annualBillableHours, requiredAnnualRevenue: requiredRevenue, minimumHourlyRate: hourlyRate, eightHourDayRate: hourlyRate * 8 };
}

const unitDefinitions: Record<string, { family: 'mass' | 'volume' | 'temperature'; label: string; toBase: (value: number) => number; fromBase: (value: number) => number }> = {
  g: { family: 'mass', label: 'gram', toBase: (v) => v / 1_000, fromBase: (v) => v * 1_000 },
  kg: { family: 'mass', label: 'kilogram', toBase: (v) => v, fromBase: (v) => v },
  lb: { family: 'mass', label: 'pound', toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
  oz: { family: 'mass', label: 'ounce', toBase: (v) => v * 0.028349523125, fromBase: (v) => v / 0.028349523125 },
  ml: { family: 'volume', label: 'milliliter', toBase: (v) => v / 1_000, fromBase: (v) => v * 1_000 },
  l: { family: 'volume', label: 'liter', toBase: (v) => v, fromBase: (v) => v },
  'us-gal': { family: 'volume', label: 'US gallon', toBase: (v) => v * 3.785411784, fromBase: (v) => v / 3.785411784 },
};

export function convertMeasurement(value: number, from: string, to: string) {
  if (!Number.isFinite(value)) throw new Error('Enter a finite measurement value.');
  if (from === to && from in unitDefinitions) return { value, from, to, result: value };
  if (from === 'C' || from === 'F' || from === 'K' || to === 'C' || to === 'F' || to === 'K') {
    if (!['C', 'F', 'K'].includes(from) || !['C', 'F', 'K'].includes(to)) throw new Error('Choose temperature units for both sides, or choose mass/volume units for both sides.');
    const kelvin = from === 'C' ? value + 273.15 : from === 'F' ? (value - 32) * 5 / 9 + 273.15 : value;
    if (kelvin < 0) throw new Error('Temperature cannot be below absolute zero.');
    const result = to === 'C' ? kelvin - 273.15 : to === 'F' ? (kelvin - 273.15) * 9 / 5 + 32 : kelvin;
    return { value, from, to, result };
  }
  const source = unitDefinitions[from]; const destination = unitDefinitions[to];
  if (!source || !destination || source.family !== destination.family) throw new Error('Choose matching mass units or matching volume units.');
  if (value < 0) throw new Error('Mass and volume values must be non-negative.');
  return { value, from, to, result: destination.fromBase(source.toBase(value)) };
}

export function runUsefulTool(tool: UtilityTool, values: Record<string, string>): RunResult {
  const op = tool.op;
  if (op === 'bytesConverter') {
    const result = convertBytes(finiteNumber(values, 'value', 'Value', 0, 1e15), values.unit || 'B');
    return jsonResult('byte-conversion.json', result, 'Byte-size conversion is ready.');
  }
  if (op === 'textDiff') {
    const diff = createLineDiff(values.leftText ?? '', values.rightText ?? '');
    return { files: [outputText('text-diff.txt', diff, 'text/plain;charset=utf-8')], summary: 'Line-by-line text comparison is ready.' };
  }
  if (op === 'subnetCalculator') {
    return jsonResult('ipv4-subnet.json', calculateIpv4Subnet(required(values, 'cidr', 'IPv4 CIDR')), 'IPv4 subnet details are ready.');
  }
  if (op === 'cssClamp') {
    const css = generateCssClamp(required(values, 'property', 'CSS property'), finiteNumber(values, 'minRem', 'Minimum size', 0, 1_000), finiteNumber(values, 'maxRem', 'Maximum size', 0, 1_000), finiteNumber(values, 'minViewportPx', 'Minimum viewport width', 1, 100_000), finiteNumber(values, 'maxViewportPx', 'Maximum viewport width', 2, 100_000));
    return { files: [outputText('fluid-css-clamp.css', css, 'text/css;charset=utf-8')], summary: 'Responsive CSS clamp() rule generated.' };
  }
  if (op === 'urlParser') {
    return jsonResult('url-details.json', parseUrlDetails(required(values, 'url', 'URL', 8_192)), 'URL components are ready as JSON.');
  }
  if (op === 'utmBuilder') {
    const result = buildUtmUrl({ url: required(values, 'url', 'Destination URL', 8_192), source: required(values, 'source', 'UTM source'), medium: required(values, 'medium', 'UTM medium'), campaign: required(values, 'campaign', 'UTM campaign'), content: values.content, term: values.term });
    return { files: [outputText('utm-link.txt', result, 'text/plain;charset=utf-8')], summary: 'Campaign URL generated locally.' };
  }
  if (op === 'contrastChecker') {
    return jsonResult('color-contrast.json', calculateContrast(required(values, 'textColor', 'Text color'), required(values, 'backgroundColor', 'Background color')), 'WCAG contrast results are ready.');
  }
  if (op === 'browserInfo') {
    const nav = typeof navigator === 'undefined' ? {} : navigator as Navigator & { deviceMemory?: number };
    const screenInfo = typeof screen === 'undefined' ? {} : screen;
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown';
    const info = collectBrowserInfo(nav, screenInfo, timeZone, typeof isSecureContext !== 'undefined' ? isSecureContext : false);
    return jsonResult('browser-environment.json', info, 'Browser environment report is ready. Review it before sharing.');
  }
  if (op === 'breakEven') {
    const result = calculateBreakEven(finiteNumber(values, 'fixedCosts', 'Fixed costs', 0), finiteNumber(values, 'pricePerUnit', 'Sale price per unit', 0), finiteNumber(values, 'variableCostPerUnit', 'Variable cost per unit', 0), finiteNumber(values, 'targetUnits', 'Target units', 0));
    return jsonResult('break-even.json', result, 'Break-even estimate is ready.');
  }
  if (op === 'cagr') {
    return jsonResult('cagr.json', calculateCagr(finiteNumber(values, 'beginningValue', 'Beginning value', 0), finiteNumber(values, 'endingValue', 'Ending value', 0), finiteNumber(values, 'years', 'Years', 0)), 'Compound annual growth estimate is ready.');
  }
  if (op === 'electricityCost') {
    const result = calculateElectricityCost(finiteNumber(values, 'watts', 'Power in watts', 0), finiteNumber(values, 'hoursPerDay', 'Hours per day', 0, 24), finiteNumber(values, 'days', 'Days', 0, 366), finiteNumber(values, 'ratePerKwh', 'Price per kWh', 0), finiteNumber(values, 'quantity', 'Number of devices', 0));
    return jsonResult('electricity-cost.json', result, 'Estimated energy use and cost are ready.');
  }
  if (op === 'freelanceRate') {
    const result = calculateFreelanceRate(finiteNumber(values, 'annualIncome', 'Annual take-home income', 0), finiteNumber(values, 'annualExpenses', 'Annual business expenses', 0), finiteNumber(values, 'taxReservePercent', 'Tax reserve', 0, 99.9), finiteNumber(values, 'billableHoursPerWeek', 'Billable hours per week', 0, 168), finiteNumber(values, 'workWeeks', 'Work weeks per year', 0, 52));
    return jsonResult('freelance-rate.json', result, 'Illustrative freelance rate estimate is ready; review local tax rules separately.');
  }
  if (op === 'weekNumber') {
    return jsonResult('iso-week.json', calculateIsoWeek(required(values, 'date', 'Date')), 'ISO week number is ready.');
  }
  if (op === 'weightedAverage') {
    const rows = required(values, 'items', 'Value, weight pairs').split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line, index) => {
      const [valueText, weightText, ...extra] = line.split(',').map((part) => part.trim());
      const value = Number(valueText); const weight = Number(weightText);
      if (extra.length || !Number.isFinite(value) || !Number.isFinite(weight) || weight < 0) throw new Error(`Line ${index + 1} must contain a finite value and a non-negative weight separated by a comma.`);
      return { value, weight };
    });
    if (!rows.length) throw new Error('Enter at least one value,weight pair.');
    const totalWeight = rows.reduce((sum, row) => sum + row.weight, 0);
    if (totalWeight <= 0) throw new Error('The total weight must be greater than zero.');
    const weightedSum = rows.reduce((sum, row) => sum + row.value * row.weight, 0);
    return jsonResult('weighted-average.json', { rows, totalWeight, weightedSum, weightedAverage: weightedSum / totalWeight }, 'Weighted average is ready.');
  }
  throw new Error(`Unsupported useful-tool operation: ${op}`);
}
