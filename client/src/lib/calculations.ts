type DateParts = { year: number; month: number; day: number };

function parseIsoDate(value: string): DateParts {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error('Enter a valid date in YYYY-MM-DD format / أدخل تاريخًا صالحًا بصيغة YYYY-MM-DD');
  const parts = { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
  if (parts.year < 1 || parts.month < 1 || parts.month > 12 || parts.day < 1 || parts.day > 31) {
    throw new Error('Date is out of range / التاريخ خارج النطاق');
  }
  const probe = new Date(0);
  probe.setUTCHours(0, 0, 0, 0);
  probe.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  if (probe.getUTCFullYear() !== parts.year || probe.getUTCMonth() !== parts.month - 1 || probe.getUTCDate() !== parts.day) {
    throw new Error('Enter a real calendar date / أدخل تاريخًا تقويميًا صحيحًا');
  }
  return parts;
}

function utcDate(parts: DateParts) {
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  return date;
}

const hijriFormatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
  year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC',
});

// Intl's Umm al-Qura data is defined for this published range; outside it,
// some runtimes extrapolate instead of reporting that the calendar is unknown.
const UMM_AL_QURA_MIN_GREGORIAN = { year: 1937, month: 3, day: 14 };
const UMM_AL_QURA_MAX_GREGORIAN = { year: 2077, month: 11, day: 16 };
const UMM_AL_QURA_MIN_HIJRI = { year: 1356, month: 1, day: 1 };
const UMM_AL_QURA_MAX_HIJRI = { year: 1500, month: 12, day: 30 };

function getHijriParts(date: Date): DateParts {
  const parts = Object.fromEntries(hijriFormatter.formatToParts(date).map((part) => [part.type, part.value]));
  const result = { year: Number(parts.year), month: Number(parts.month), day: Number(parts.day) };
  if (!Number.isInteger(result.year) || !Number.isInteger(result.month) || !Number.isInteger(result.day)) {
    throw new Error('Umm al-Qura calendar conversion is unavailable in this browser / تحويل تقويم أم القرى غير متاح في هذا المتصفح');
  }
  return result;
}

function compareDateParts(a: DateParts, b: DateParts) {
  return a.year - b.year || a.month - b.month || a.day - b.day;
}

function parseHijriDate(value: string): DateParts {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error('Enter a valid date in YYYY-MM-DD format / أدخل تاريخًا صالحًا بصيغة YYYY-MM-DD');
  const parts = { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
  if (parts.month < 1 || parts.month > 12 || parts.day < 1 || parts.day > 30) {
    throw new Error('Invalid Hijri date / التاريخ الهجري غير صالح');
  }
  return parts;
}

export function calculateAge(birthDate: string) {
  const parts = parseIsoDate(birthDate);
  const birth = new Date(0);
  birth.setHours(12, 0, 0, 0);
  birth.setFullYear(parts.year, parts.month - 1, parts.day);
  const today = new Date();
  const todayOrdinal = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const birthOrdinal = utcDate(parts).getTime();
  if (birthOrdinal > todayOrdinal) throw new Error('Birth date cannot be in the future / لا يمكن أن يكون تاريخ الميلاد في المستقبل');

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();
  if (days < 0) { months--; days += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
  if (months < 0) { years--; months += 12; }
  return { years, months, days, totalDays: Math.floor((todayOrdinal - birthOrdinal) / 86400000) };
}

export function convertDate(date: string, type: string) {
  if (type === 'gregorian-to-hijri') {
    const gregorian = parseIsoDate(date);
    if (compareDateParts(gregorian, UMM_AL_QURA_MIN_GREGORIAN) < 0 || compareDateParts(gregorian, UMM_AL_QURA_MAX_GREGORIAN) > 0) {
      throw new Error('Date is outside the supported Umm al-Qura range / التاريخ خارج نطاق تقويم أم القرى المدعوم');
    }
    const hijri = getHijriParts(utcDate(gregorian));
    return { convertedDate: `${hijri.year}-${String(hijri.month).padStart(2, '0')}-${String(hijri.day).padStart(2, '0')} AH` };
  }
  if (type !== 'hijri-to-gregorian') throw new Error('Unsupported conversion direction / اتجاه التحويل غير مدعوم');

  const target = parseHijriDate(date);
  if (compareDateParts(target, UMM_AL_QURA_MIN_HIJRI) < 0 || compareDateParts(target, UMM_AL_QURA_MAX_HIJRI) > 0) {
    throw new Error('Date is outside the supported Umm al-Qura range / التاريخ خارج نطاق تقويم أم القرى المدعوم');
  }
  const estimatedGregorianYear = Math.floor((target.year - 1) * 0.970224 + 622);
  let low = Date.UTC(estimatedGregorianYear - 1, 0, 1) / 86400000;
  let high = Date.UTC(estimatedGregorianYear + 2, 0, 1) / 86400000;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const current = getHijriParts(new Date(middle * 86400000));
    const comparison = compareDateParts(current, target);
    if (comparison === 0) {
      const gregorian = new Date(middle * 86400000);
      return { convertedDate: `${gregorian.getUTCFullYear()}-${String(gregorian.getUTCMonth() + 1).padStart(2, '0')}-${String(gregorian.getUTCDate()).padStart(2, '0')}` };
    }
    if (comparison < 0) low = middle + 1;
    else high = middle - 1;
  }
  throw new Error('This Hijri date is invalid or outside the browser calendar range / التاريخ الهجري غير صالح أو خارج نطاق التقويم المتاح');
}

export function calculateBMI(weight: number, height: number) {
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    throw new Error('Weight and height must be finite positive numbers / يجب أن يكون الوزن والطول رقمين موجبين ومحدودين');
  }
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  if (!Number.isFinite(bmi)) throw new Error('BMI is outside the supported numeric range / مؤشر كتلة الجسم خارج النطاق العددي المدعوم');
  
  let category = '';
  let colorClass = '';
  if (bmi < 18.5) {
    category = 'نقص في الوزن';
    colorClass = 'text-blue-600';
  } else if (bmi < 25) {
    category = 'وزن طبيعي';
    colorClass = 'text-green-600';
  } else if (bmi < 30) {
    category = 'زيادة في الوزن';
    colorClass = 'text-yellow-600';
  } else {
    category = 'سمنة';
    colorClass = 'text-red-600';
  }

  return {
    bmi: bmi.toFixed(1),
    category,
    colorClass
  };
}

export function calculatePercentage(number: number, total: number) {
  if (!Number.isFinite(number) || !Number.isFinite(total) || total === 0) {
    throw new Error('Enter finite numbers and a non-zero total / أدخل أرقامًا محدودة وإجماليًا غير صفري');
  }
  const percentage = (number / total) * 100;
  if (!Number.isFinite(percentage)) throw new Error('Percentage is outside the supported numeric range / النسبة خارج النطاق العددي المدعوم');
  return {
    percentage: percentage.toFixed(2),
    calculation: `${number} من ${total} = ${percentage.toFixed(2)}%`
  };
}

function secureRandomInt(min: number, max: number) {
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || min > max || max - min + 1 > 0x100000000) {
    throw new Error('Bounds must be ordered integers in a supported range / يجب أن يكون الحدّان عددين صحيحين وضمن نطاق مدعوم');
  }
  if (!globalThis.crypto?.getRandomValues) throw new Error('Secure random generation is unavailable / التوليد العشوائي الآمن غير متاح');
  const range = max - min + 1;
  const limit = Math.floor(0x100000000 / range) * range;
  const sample = new Uint32Array(1);
  do { globalThis.crypto.getRandomValues(sample); } while (sample[0] >= limit);
  return min + (sample[0] % range);
}

export function generateRandomNumber(min: number, max: number) {
  const randomNum = secureRandomInt(min, max);
  return {
    number: randomNum,
    min,
    max
  };
}

export function calculateDateDifference(date1: string, date2: string) {
  const d1 = utcDate(parseIsoDate(date1));
  const d2 = utcDate(parseIsoDate(date2));
  const daysDifference = Math.abs(d2.getTime() - d1.getTime()) / 86400000;
  
  const weeks = Math.floor(daysDifference / 7);
  const remainingDays = daysDifference % 7;

  return {
    days: daysDifference,
    weeks,
    remainingDays
  };
}

export function calculateTax(basePrice: number, taxRate: number) {
  if (!Number.isFinite(basePrice) || basePrice < 0 || !Number.isFinite(taxRate) || taxRate < 0) {
    throw new Error('Price and tax rate must be finite non-negative numbers / يجب أن يكون السعر ومعدل الضريبة رقمين محدودين وغير سالبين');
  }
  const taxAmount = (basePrice * taxRate) / 100;
  const totalPrice = basePrice + taxAmount;
  if (!Number.isFinite(taxAmount) || !Number.isFinite(totalPrice)) throw new Error('Tax result is outside the supported numeric range / نتيجة الضريبة خارج النطاق العددي المدعوم');

  return {
    basePrice: basePrice.toFixed(2),
    taxRate: taxRate.toFixed(2),
    taxAmount: taxAmount.toFixed(2),
    totalPrice: totalPrice.toFixed(2)
  };
}

export function calculateSquareRoot(number: number) {
  if (!Number.isFinite(number) || number < 0) throw new Error('Enter a finite non-negative number / أدخل رقمًا محدودًا غير سالب');
  const result = Math.sqrt(number);
  const isExact = number === Math.pow(Math.floor(result), 2);
  
  return {
    number,
    result: result.toFixed(6),
    note: isExact ? '✓ هذا الرقم له جذر تربيعي صحيح' : 'القيمة مقربة إلى 6 منازل عشرية'
  };
}

export function calculateGPA(courses: Array<{ grade: number; hours: number }>) {
  if (!Array.isArray(courses) || courses.length === 0 || courses.some((course) =>
    !course || !Number.isFinite(course.grade) || course.grade < 0 || course.grade > 100 ||
    !Number.isFinite(course.hours) || course.hours <= 0
  )) throw new Error('Each course needs a grade from 0 to 100 and positive credit hours / يجب أن تكون درجة كل مادة من 0 إلى 100 وساعاتها موجبة');
  let totalPoints = 0;
  let totalHours = 0;
  let validCourses = 0;

  courses.forEach(course => {
    if (course.hours > 0) {
      let gpaPoints;
      if (course.grade >= 90) gpaPoints = 4.0;
      else if (course.grade >= 80) gpaPoints = 3.0;
      else if (course.grade >= 70) gpaPoints = 2.0;
      else if (course.grade >= 60) gpaPoints = 1.0;
      else gpaPoints = 0.0;
      
      totalPoints += gpaPoints * course.hours;
      totalHours += course.hours;
      validCourses++;
    }
  });

  if (totalHours === 0) throw new Error('Add at least one course with credit hours / أضف مادة واحدة على الأقل بساعات معتمدة');
  const gpa = totalPoints / totalHours;

  return {
    gpa: gpa.toFixed(2),
    validCourses,
    totalHours
  };
}

export function convertUnits(value: number, fromUnit: string, toUnit: string, category: string) {
  if (!Number.isFinite(value)) throw new Error('Enter a finite value / أدخل قيمة رقمية محدودة');
  const conversions: { [key: string]: { [key: string]: number } } = {
    length: {
      meter: 1,
      kilometer: 0.001,
      centimeter: 100,
      millimeter: 1000,
      inch: 39.3701,
      foot: 3.28084,
      yard: 1.09361,
      mile: 0.000621371,
      nauticalMile: 0.000539957
    },
    weight: {
      kilogram: 1,
      gram: 1000,
      pound: 2.20462,
      ounce: 35.274,
      ton: 0.001,
      stone: 0.157473
    },
    volume: {
      liter: 1,
      milliliter: 1000,
      gallon: 0.264172,
      quart: 1.05669,
      pint: 2.11338,
      cup: 4.22675,
      fluidOunce: 33.814,
      tablespoon: 67.628,
      teaspoon: 202.884,
      cubicMeter: 0.001,
      cubicCentimeter: 1000
    },
    area: {
      squareMeter: 1,
      squareKilometer: 0.000001,
      squareCentimeter: 10000,
      squareMillimeter: 1000000,
      squareFoot: 10.7639,
      squareInch: 1550.0031,
      squareYard: 1.19599,
      acre: 0.000247105,
      hectare: 0.0001
    },
    numbers: {
      units: 1,
      tens: 0.1,
      hundreds: 0.01,
      thousands: 0.001,
      tenThousands: 0.0001,
      hundredThousands: 0.00001,
      millions: 0.000001
    }
  };

  if (category === 'temperature') {
    const supported = new Set(['celsius', 'fahrenheit', 'kelvin']);
    if (!supported.has(fromUnit) || !supported.has(toUnit)) return { error: 'Unsupported temperature unit / وحدة درجة الحرارة غير مدعومة' };
    const minimumKelvin = fromUnit === 'celsius' ? -273.15 : fromUnit === 'fahrenheit' ? -459.67 : 0;
    if (value < minimumKelvin) return { error: 'Temperature is below absolute zero / درجة الحرارة أقل من الصفر المطلق' };
    let result = value;
    if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
      result = (value * 9/5) + 32;
    } else if (fromUnit === 'celsius' && toUnit === 'kelvin') {
      result = value + 273.15;
    } else if (fromUnit === toUnit) {
      result = value;
    } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
      result = (value - 32) * 5/9;
    } else if (fromUnit === 'fahrenheit' && toUnit === 'kelvin') {
      result = ((value - 32) * 5/9) + 273.15;
    } else if (fromUnit === 'kelvin' && toUnit === 'celsius') {
      result = value - 273.15;
    } else if (fromUnit === 'kelvin' && toUnit === 'fahrenheit') {
      result = ((value - 273.15) * 9/5) + 32;
    }
    
    if (!Number.isFinite(result)) return { error: 'Conversion result is outside the supported numeric range / نتيجة التحويل خارج النطاق العددي المدعوم' };
    return {
      result: result.toFixed(2),
      fromValue: value,
      fromUnit,
      toUnit
    };
  } else {
    const categoryConversions = conversions[category];
    if (categoryConversions && Object.hasOwn(categoryConversions, fromUnit) && Object.hasOwn(categoryConversions, toUnit)) {
      const baseValue = value / categoryConversions[fromUnit];
      const result = baseValue * categoryConversions[toUnit];
      if (!Number.isFinite(result)) return { error: 'Conversion result is outside the supported numeric range / نتيجة التحويل خارج النطاق العددي المدعوم' };
      return {
        result: result.toFixed(6),
        fromValue: value,
        fromUnit,
        toUnit
      };
    }
  }

  return { error: 'تحويل غير مدعوم' };
}

export function generatePassword(length: number, options: { uppercase: boolean; lowercase: boolean; numbers: boolean; symbols: boolean; useWords: boolean }) {
  if (!Number.isInteger(length) || length < 4 || length > 50) throw new Error('Password length must be an integer from 4 to 50 / يجب أن يكون طول كلمة المرور عددًا صحيحًا من 4 إلى 50');
  const chars = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  const groups = [
    options.uppercase ? chars.uppercase : '',
    options.lowercase ? chars.lowercase : '',
    options.numbers ? chars.numbers : '',
    options.symbols ? chars.symbols : '',
  ].filter(Boolean);
  if (!groups.length) throw new Error('Choose at least one character type / اختر نوعًا واحدًا على الأقل من الأحرف');
  if (groups.length > length) throw new Error('Password is too short for the selected character types / كلمة المرور أقصر من أنواع الأحرف المختارة');

  const commonWords = ['blue', 'lake', 'book', 'star', 'apple', 'cloud', 'house', 'ocean', 'river', 'sunset', 'flower', 'castle', 'dragon', 'wizard', 'tiger', 'eagle', 'silver', 'golden'];
  let prefix = '';
  if (options.useWords) {
    if (!options.uppercase && !options.lowercase) throw new Error('Word style requires uppercase or lowercase letters / يتطلب نمط الكلمات اختيار الأحرف الكبيرة أو الصغيرة');
    const availableLength = length - groups.length;
    const words = commonWords.filter((word) => word.length <= availableLength);
    if (!words.length) throw new Error('Choose a longer password for word style / اختر طولًا أكبر لنمط الكلمات');
    const word = words[secureRandomInt(0, words.length - 1)];
    prefix = options.uppercase && !options.lowercase ? word.toUpperCase() : options.uppercase ? word[0].toUpperCase() + word.slice(1) : word;
  }

  const characterPool = groups.join('');
  const suffix = [] as string[];
  for (const group of groups) suffix.push(group[secureRandomInt(0, group.length - 1)]);
  while (prefix.length + suffix.length < length) suffix.push(characterPool[secureRandomInt(0, characterPool.length - 1)]);
  for (let i = suffix.length - 1; i > 0; i--) {
    const j = secureRandomInt(0, i);
    [suffix[i], suffix[j]] = [suffix[j], suffix[i]];
  }
  const password = prefix + suffix.join('');
  const strength = calculatePasswordStrength(password);
  return { password, strength, strengthText: getStrengthText(strength), length: password.length, type: options.useWords ? 'word-based' : 'random' };
}

function calculatePasswordStrength(password: string): number {
  let strength = 0;
  
  if (password.length >= 8) strength += 20;
  if (password.length >= 12) strength += 15;
  if (password.length >= 16) strength += 10;
  
  if (/[A-Z]/.test(password)) strength += 15;
  if (/[a-z]/.test(password)) strength += 15;
  if (/[0-9]/.test(password)) strength += 15;
  if (/[^A-Za-z0-9]/.test(password)) strength += 20;
  
  if (/(.)\1{2,}/.test(password)) strength -= 10;
  if (/123|abc|qwe/i.test(password)) strength -= 15;
  
  return Math.min(100, Math.max(0, strength));
}

function getStrengthText(strength: number): string {
  if (strength >= 90) return 'ممتازة';
  if (strength >= 75) return 'قوية جداً';
  if (strength >= 60) return 'قوية';
  if (strength >= 40) return 'متوسطة';
  if (strength >= 25) return 'ضعيفة';
  return 'ضعيفة جداً';
}

function generateSalt(length: number): string {
  const chars = '0123456789abcdef';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars[secureRandomInt(0, chars.length - 1)];
  }
  return result;
}

function encodeBMO(text: string): string {
  return `BMO${encodeBase64Utf8(text).replace(/\+/g, '_').replace(/\//g, '-').replace(/=/g, '')}END`;
}

const decodeMessage = (language: 'en' | 'ar', english: string, arabic: string) => language === 'en' ? english : arabic;

function decodeBMO(encryptedText: string, language: 'en' | 'ar' = 'ar'): string {
  try {
    if (!encryptedText.startsWith('BMO') || !encryptedText.endsWith('END')) {
      return decodeMessage(language, 'Error: input does not use BMO encoding', 'خطأ: النص ليس بترميز BMO');
    }
    const payload = encryptedText.slice(3, -3);
    if (!/^[A-Za-z0-9_-]*$/.test(payload)) return decodeMessage(language, 'Error: invalid BMO-encoded input', 'خطأ: نص BMO غير صالح');
    return decodeBase64Utf8(payload.replace(/_/g, '+').replace(/-/g, '/') + '='.repeat((4 - payload.length % 4) % 4));
  } catch {
    return decodeMessage(language, 'Error: could not decode BMO input', 'خطأ في فك ترميز BMO');
  }
}

function encodeLOL(text: string): string {
  return `LOL${encodeBase64Utf8(text).replace(/\+/g, '_').replace(/\//g, '-').replace(/=/g, '')}END`;
}

function decodeLOL(encodedText: string, language: 'en' | 'ar' = 'ar'): string {
  try {
    if (!encodedText.startsWith('LOL') || !encodedText.endsWith('END')) return decodeMessage(language, 'Error: input does not use LOL encoding', 'خطأ: النص ليس بترميز LOL');
    const payload = encodedText.slice(3, -3);
    if (!/^[A-Za-z0-9_-]*$/.test(payload)) return decodeMessage(language, 'Error: invalid LOL-encoded input', 'خطأ: نص LOL غير صالح');
    return decodeBase64Utf8(payload.replace(/_/g, '+').replace(/-/g, '/') + '='.repeat((4 - payload.length % 4) % 4));
  } catch {
    return decodeMessage(language, 'Error: could not decode LOL input', 'خطأ في فك ترميز LOL');
  }
}

function encodeBase64Utf8(text: string) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let start = 0; start < bytes.length; start += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(start, start + 0x8000));
  }
  return btoa(binary);
}

function decodeBase64Utf8(text: string) {
  const binary = atob(text.trim().replace(/\s+/g, ''));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

function autoDetectAndDecode(text: string, language: 'en' | 'ar' = 'ar'): string {
  const detectionResults: Array<{method: string, result: string, confidence: number}> = [];
  
  if (text.startsWith('BMO') && text.endsWith('END')) {
    const result = decodeBMO(text, language);
    if (!result.startsWith('Error:') && !result.startsWith('خطأ:')) {
      detectionResults.push({method: 'BMO', result, confidence: 95});
    }
  }
  
  try {
    const base64Result = decodeBase64Utf8(text);
    if (base64Result.length > 0 && !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(base64Result)) {
      detectionResults.push({method: 'Base64', result: base64Result, confidence: 80});
    }
  } catch {}
  
  for (let shift = 1; shift <= 25; shift++) {
    const result = text.split('').map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const base = code >= 65 && code <= 90 ? 65 : 97;
        return String.fromCharCode(((code - base - shift + 26) % 26) + base);
      }
      return char;
    }).join('');
    
    const englishWords = /\b(the|and|or|in|on|at|to|for|of|with|by)\b/i;
    const arabicWords = /\b(في|من|إلى|على|مع|هذا|هذه|ذلك|تلك)\b/;
    
    if (englishWords.test(result) || arabicWords.test(result)) {
      detectionResults.push({method: `Caesar (${shift})`, result, confidence: 60});
    }
  }
  
  const atbashResult = text.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const isUpper = code >= 65 && code <= 90;
      const base = isUpper ? 65 : 97;
      return String.fromCharCode((25 - (code - base)) + base);
    }
    return char;
  }).join('');
  
  if (atbashResult !== text) {
    detectionResults.push({method: 'Atbash', result: atbashResult, confidence: 50});
  }
  
  if (text.includes('-') && /^[\d-]+$/.test(text)) {
    const lolResult = text.split('-').map(part => {
      const num = parseInt(part);
      if (num >= 1 && num <= 26) {
        return String.fromCharCode(num + 96);
      }
      return part;
    }).join('');
    
    if (lolResult !== text) {
      detectionResults.push({method: 'LOL', result: lolResult, confidence: 70});
    }
  }
  
  const reverseResult = text.split('').reverse().join('');
  if (reverseResult !== text) {
    detectionResults.push({method: 'Reverse', result: reverseResult, confidence: 40});
  }
  
  detectionResults.sort((a, b) => b.confidence - a.confidence);
  
  if (detectionResults.length > 0) {
    const best = detectionResults[0];
    let output = language === 'en' ? `Encoding detected automatically\n\n` : `تم اكتشاف طريقة الترميز تلقائيًا\n\n`;
    output += `${language === 'en' ? 'Method' : 'الطريقة'}: ${best.method}\n`;
    output += `${language === 'en' ? 'Confidence' : 'الثقة'}: ${best.confidence}%\n\n`;
    output += `${language === 'en' ? 'Decoded text' : 'النص بعد فك الترميز'}:\n${best.result}\n\n`;
    
    if (detectionResults.length > 1) {
      output += `${language === 'en' ? 'Other possibilities' : 'احتمالات أخرى'}:\n`;
      detectionResults.slice(1, 3).forEach(result => {
        output += `• ${result.method} (${result.confidence}%): ${result.result.slice(0, 50)}${result.result.length > 50 ? '...' : ''}\n`;
      });
    }
    
    return output;
  }
  
  return decodeMessage(language, 'No supported encoding was detected. The text may be plain or use an unsupported method.', 'لم يُكتشف ترميز مدعوم. قد يكون النص عاديًا أو يستخدم طريقة غير مدعومة.');
}

export function encodeText(text: string, method: string) {
  switch (method) {
    case 'caesar':
      return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const base = code >= 65 && code <= 90 ? 65 : 97;
          return String.fromCharCode(((code - base + 3) % 26) + base);
        }
        return char;
      }).join('');
    
    case 'lol':
      return encodeLOL(text);
    
    case 'base64':
      return encodeBase64Utf8(text);
    
    case 'reverse':
      return text.split('').reverse().join('');
    
    case 'atbash':
      return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const isUpper = code >= 65 && code <= 90;
          const base = isUpper ? 65 : 97;
          const newChar = String.fromCharCode((25 - (code - base)) + base);
          return newChar;
        }
        return char;
      }).join('');
    
    case 'bmo':
      return encodeBMO(text);
    
    default:
      return text;
  }
}

export function decodeText(text: string, method: string, language: 'en' | 'ar' = 'ar') {
  switch (method) {
    case 'caesar':
      return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const base = code >= 65 && code <= 90 ? 65 : 97;
          return String.fromCharCode(((code - base - 3 + 26) % 26) + base);
        }
        return char;
      }).join('');
    
    case 'lol':
      return decodeLOL(text, language);
    
    case 'base64':
      try {
        return decodeBase64Utf8(text);
      } catch {
        return decodeMessage(language, 'Error: invalid Base64 or UTF-8 input', 'خطأ: نص Base64 أو UTF-8 غير صالح');
      }
    
    case 'reverse':
      return text.split('').reverse().join('');
    
    case 'atbash':
      return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const isUpper = code >= 65 && code <= 90;
          const base = isUpper ? 65 : 97;
          const newChar = String.fromCharCode((25 - (code - base)) + base);
          return newChar;
        }
        return char;
      }).join('');
    
    case 'bmo':
      return decodeBMO(text, language);
    
    case 'auto':
      return autoDetectAndDecode(text, language);
    
    default:
      return text;
  }
}

export function generateDetectorCode(): string {
  const timestamp = Date.now();
  const randomPart = Math.random().toString(36).substring(2, 8);
  const checksum = (timestamp + randomPart.charCodeAt(0)).toString(16);
  
  return `DTC-${randomPart}-${checksum}`;
}

export function validateDetectorCode(code: string): boolean {
  if (!code.startsWith('DTC-')) return false;
  
  const parts = code.split('-');
  if (parts.length !== 3) return false;
  
  const randomPart = parts[1];
  const providedChecksum = parts[2];
  
  return randomPart.length === 6 && providedChecksum.length >= 2;
}

export function convertColor(color: string, fromFormat: string, toFormat: string) {
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  if (fromFormat === 'hex' && toFormat === 'rgb') {
    const rgb = hexToRgb(color);
    return rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : 'خطأ في التحويل';
  }

  return 'تحويل غير مدعوم حالياً';
}
