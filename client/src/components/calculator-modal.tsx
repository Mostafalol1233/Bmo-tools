import { lazy, Suspense, useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import ExtraToolContent from "@/components/extra-tool-content";
import { useLanguage } from "@/contexts/LanguageContext";
import { additionalTools } from "@/lib/additional-tool-catalog";
import {
  calculateAge,
  convertDate,
  calculateBMI,
  calculatePercentage,
  generateRandomNumber,
  calculateDateDifference,
  calculateTax,
  calculateSquareRoot,
  calculateGPA,
  convertUnits,
  generatePassword,
  encodeText,
  decodeText,
  convertColor,
  generateDetectorCode,
  validateDetectorCode
} from "@/lib/calculations";

const PdfToolkit = lazy(() => import("@/components/pdf-toolkit"));
const AdditionalToolContent = lazy(() => import("@/components/additional-tool-content"));
const SpecialToolContent = lazy(() => import("@/components/special-tool-content"));
const additionalToolIds = new Set(additionalTools.map((tool) => tool.id));
const specialToolIds = new Set([
  "pomodoro-timer", "stopwatch", "typing-speed-test", "regex-tester",
  "image-resizer", "image-compressor", "image-format-converter", "image-color-sampler",
  "image-palette-extractor", "favicon-maker", "image-metadata-cleaner", "image-data-url-builder",
]);

interface CalculatorModalProps {
  toolId: string;
  onClose: () => void;
}

interface GPACourse {
  grade: number | null;
  hours: number | null;
}

const extraToolIds = new Set([
  "discount-calculator",
  "tip-calculator",
  "loan-calculator",
  "compound-interest",
  "salary-calculator",
  "text-counter",
  "case-converter",
  "average-calculator",
  "date-calculator",
  "percentage-change"
]);

export default function CalculatorModal({ toolId, onClose }: CalculatorModalProps) {
  const { t, language, setLanguage } = useLanguage();
  const ui = language === 'en' ? {
    birthDate: 'Your birth date', calculateAge: 'Calculate age', ageResult: 'Age calculation result:', year: 'year', month: 'month', day: 'day', totalDays: 'Total days:', missingBirthDate: 'Please enter your birth date', missingDate: 'Please enter a date', missingDates: 'Please enter both dates', invalidValues: 'Please enter valid values', missingText: 'Please enter text', invalidBirthDate: 'Invalid birth date', dateConversionFailed: 'Date conversion failed', invalidBmi: 'Enter a finite positive weight and height', invalidPercentage: 'Enter finite numbers; total cannot be zero', invalidRandom: 'Enter ordered safe integers', missingTarget: 'Choose a date and time', futureTarget: 'Choose a future date and time', invalidDateDifference: 'Date difference failed', invalidTax: 'Enter valid values', invalidSqrt: 'Enter a finite, non-negative number', invalidGpa: 'Enter a grade and positive hours for each course', noCourses: 'Enter valid grades and hours for at least one course',
    conversionType: 'Conversion type', gregorianToHijri: 'Gregorian to Hijri', hijriToGregorian: 'Hijri to Gregorian', gregorianDate: 'Gregorian date', hijriDate: 'Hijri date (YYYY-MM-DD)', convertDate: 'Convert date', conversionResult: 'Conversion result:', calendarNote: 'Umm al-Qura calendar; the day may vary by local calendar or sighting.',
    weightKg: 'Weight (kilograms)', heightCm: 'Height (centimeters)', calculateBmi: 'Calculate BMI', reference: 'Reference:', underweight: 'Below 18.5: Underweight', normalWeight: '18.5 - 24.9: Normal weight', overweight: '25 - 29.9: Overweight', obesity: '30 or above: Obesity',
    number: 'Number', total: 'Of total', calculatePercentage: 'Calculate percentage',
    minimum: 'Minimum number', maximum: 'Maximum number', generateRandom: 'Generate random number', randomBetween: 'Random number between',
    targetDate: 'Target date', startCountdown: 'Start countdown', timeUp: 'Time is up!', countdownFinished: 'Countdown finished', hour: 'hour', minute: 'minute', second: 'second', countdownRunning: 'Countdown running:',
    firstDate: 'First date', secondDate: 'Second date', calculateDifference: 'Calculate difference', or: 'or', week: 'week', days: 'days',
    basePrice: 'Base price', taxRate: 'Tax rate (%)', calculateTax: 'Calculate tax', taxAmount: 'Tax amount', totalPrice: 'Total price',
    calculateSqrt: 'Calculate square root',
    grade: 'Grade', hours: 'Hours', removeCourse: 'Remove course', addCourse: 'Add course', calculateGpa: 'Calculate GPA', gpa: 'GPA (out of 4.0)', courseCount: 'Number of courses', totalHours: 'Total hours', approximateScale: '* Approximate conversion: A=4.0, B=3.0, C=2.0, D=1.0, F=0.0',
    category: 'Conversion category', length: 'Length and distance', weight: 'Weight and mass', volume: 'Volume and capacity', area: 'Area', numbers: 'Numbers and counting', temperature: 'Temperature', from: 'From', to: 'To', value: 'Value', convertUnit: 'Convert unit', commonConversions: 'Common quick conversions:', copyResult: 'Copy result', sameCategoryHint: 'Make sure to choose compatible units from the same category', distanceConversion: 'Length and distance conversion', weightConversion: 'Weight and mass conversion', volumeConversion: 'Volume and capacity conversion', areaConversion: 'Area conversion', numberConversion: 'Numbers and counting conversion', temperatureConversion: 'Temperature conversion',
    passwordLength: 'Password length', readableWords: 'Add a readable word pattern while keeping the selected length', uppercase: 'Uppercase letters (A-Z)', lowercase: 'Lowercase letters (a-z)', numbersOption: 'Numbers (0-9)', symbols: 'Symbols (!@#$%)', generatePassword: 'Create secure password', passwordHint: 'Generated locally with a cryptographically secure browser random generator; strength is an estimate.', passwordStrength: 'Password strength:', type: 'Type:', wordBased: 'Word-based', random: 'Random', lengthLabel: 'Length:', characters: 'characters', copyPassword: 'Copy password',
    textToProcess: 'Text to process', textPlaceholder: 'Enter text here...', encodingType: 'Encoding method', operation: 'Operation', encode: 'Encode', decode: 'Decode', autoDetector: 'Automatic detector', processText: 'Process text', detectorManagement: 'Automatic detector management', newCode: 'Create new code', activationCode: 'Enter activation code (DTC-xxxxxx-xxxx)', codeCreated: 'New activation code created', saveCode: 'Save this code to use the automatic detector', copyCode: 'Copy code', validCode: 'Valid and active code', invalidCode: 'Invalid code', detectorReady: 'You can now use the automatic detector', checkCode: 'Check the entered code', originalText: 'Original text:', result: 'Result', advancedBmo: 'BMO reversible Base64 encoding (not encryption)', advancedBmoHint: 'This uses Base64 text with a prefix and suffix. It is reversible without a key and provides no confidentiality or security.', copyResultText: 'Copy result', chooseColor: 'Choose a color', showColorInfo: 'Show color information', selectedColor: 'Selected color', unavailable: 'Tool is currently unavailable',
  } : {
    birthDate: 'تاريخ ميلادك', calculateAge: 'احسب العمر', ageResult: 'نتيجة حساب العمر:', year: 'سنة', month: 'شهر', day: 'يوم', totalDays: 'إجمالي الأيام:', missingBirthDate: 'يرجى إدخال تاريخ الميلاد', missingDate: 'يرجى إدخال التاريخ', missingDates: 'يرجى إدخال التاريخين', invalidValues: 'يرجى إدخال قيم صحيحة', missingText: 'يرجى إدخال النص', invalidBirthDate: 'تاريخ الميلاد غير صالح', dateConversionFailed: 'تعذر تحويل التاريخ', invalidBmi: 'يرجى إدخال الوزن والطول بشكل صحيح', invalidPercentage: 'يرجى إدخال أرقام صحيحة', invalidRandom: 'أدخل حدّين صحيحين وآمنين، ويجب ألا يتجاوز الحد الأدنى الحد الأعلى', missingTarget: 'يرجى اختيار تاريخ ووقت', futureTarget: 'يرجى اختيار تاريخ ووقت في المستقبل', invalidDateDifference: 'تعذر حساب الفرق', invalidTax: 'يرجى إدخال قيم صحيحة', invalidSqrt: 'يرجى إدخال رقم محدود (غير سالب)', invalidGpa: 'أكمل الدرجة والساعات لكل مادة', noCourses: 'يرجى إدخال درجات وساعات صحيحة لمادة واحدة على الأقل',
    conversionType: 'نوع التحويل', gregorianToHijri: 'ميلادي إلى هجري', hijriToGregorian: 'هجري إلى ميلادي', gregorianDate: 'التاريخ الميلادي', hijriDate: 'التاريخ الهجري (YYYY-MM-DD)', convertDate: 'تحويل التاريخ', conversionResult: 'نتيجة التحويل:', calendarNote: 'تقويم أم القرى؛ قد يختلف اليوم حسب التقويم المحلي أو الرؤية.',
    weightKg: 'الوزن (كيلوجرام)', heightCm: 'الطول (سنتيمتر)', calculateBmi: 'احسب BMI', reference: 'المرجع:', underweight: 'أقل من 18.5: نقص في الوزن', normalWeight: '18.5 - 24.9: وزن طبيعي', overweight: '25 - 29.9: زيادة في الوزن', obesity: '30 فأكثر: سمنة',
    number: 'الرقم', total: 'من إجمالي', calculatePercentage: 'احسب النسبة', minimum: 'الرقم الأدنى', maximum: 'الرقم الأعلى', generateRandom: 'توليد رقم عشوائي', randomBetween: 'رقم عشوائي بين',
    targetDate: 'التاريخ المستهدف', startCountdown: 'بدء العداد', timeUp: 'انتهى الوقت!', countdownFinished: '🎉 تم الانتهاء من العد التنازلي 🎉', hour: 'ساعة', minute: 'دقيقة', second: 'ثانية', countdownRunning: 'العد التنازلي جاري:', firstDate: 'التاريخ الأول', secondDate: 'التاريخ الثاني', calculateDifference: 'احسب الفرق', or: 'أو:', week: 'أسبوع', days: 'أيام', basePrice: 'السعر الأساسي', taxRate: 'نسبة الضريبة (%)', calculateTax: 'احسب الضريبة', taxAmount: 'مبلغ الضريبة', totalPrice: 'المجموع الكلي', calculateSqrt: 'احسب الجذر التربيعي', grade: 'الدرجة', hours: 'الساعات', removeCourse: 'حذف مادة', addCourse: 'إضافة مادة', calculateGpa: 'احسب المعدل', gpa: 'المعدل التراكمي (من 4.0)', courseCount: 'عدد المواد', totalHours: 'إجمالي الساعات', approximateScale: '* التحويل تقريبي: A=4.0, B=3.0, C=2.0, D=1.0, F=0.0', category: 'فئة التحويل', length: 'الطول والمسافة', weight: 'الوزن والكتلة', volume: 'الحجم والسعة', area: 'المساحة', numbers: 'الأرقام والعد', temperature: 'درجة الحرارة', from: 'من', to: 'إلى', value: 'القيمة', convertUnit: 'تحويل الوحدة', commonConversions: 'تحويلات سريعة شائعة:', copyResult: 'نسخ النتيجة', sameCategoryHint: 'تأكد من اختيار وحدات متوافقة من نفس الفئة', distanceConversion: 'تحويل المسافات والأطوال', weightConversion: 'تحويل الأوزان والكتل', volumeConversion: 'تحويل الأحجام والسعات', areaConversion: 'تحويل المساحات', numberConversion: 'تحويل الأرقام والعد', temperatureConversion: 'تحويل درجات الحرارة', passwordLength: 'طول كلمة المرور', readableWords: 'إضافة نمط كلمات مقروء مع الحفاظ على الطول المحدد', uppercase: 'أحرف كبيرة (A-Z)', lowercase: 'أحرف صغيرة (a-z)', numbersOption: 'أرقام (0-9)', symbols: 'رموز (!@#$%)', generatePassword: 'إنشاء كلمة مرور آمنة', passwordHint: 'يُنشأ النص محليًا باستخدام مولّد عشوائي آمن في المتصفح؛ مؤشر القوة تقديري.', passwordStrength: 'قوة كلمة المرور:', type: 'النوع:', wordBased: 'مبنية على كلمات', random: 'عشوائية', lengthLabel: 'الطول:', characters: 'حرف', copyPassword: 'نسخ كلمة المرور', textToProcess: 'النص المراد معالجته', textPlaceholder: 'أدخل النص هنا...', encodingType: 'طريقة التحويل', operation: 'العملية', encode: 'ترميز', decode: 'فك الترميز', autoDetector: '🔍 كاشف تلقائي', processText: 'معالجة النص', detectorManagement: 'إدارة الكاشف التلقائي', newCode: 'إنشاء كود جديد', activationCode: 'أدخل كود التفعيل (DTC-xxxxxx-xxxx)', codeCreated: 'تم إنشاء كود تفعيل جديد', saveCode: 'احفظ هذا الكود لاستخدام الكاشف التلقائي', copyCode: 'نسخ الكود', validCode: '✓ كود صحيح ومفعل', invalidCode: '✗ كود غير صحيح', detectorReady: 'يمكنك الآن استخدام الكاشف التلقائي', checkCode: 'تحقق من صحة الكود المدخل', originalText: 'النص الأصلي:', result: 'النتيجة', advancedBmo: 'ترميز BMO القابل للعكس (ليس تشفيرًا)', advancedBmoHint: 'يستخدم هذا ترميز Base64 مع بادئة ولاحقة. يمكن عكسه دون مفتاح ولا يوفر سرية أو حماية.', copyResultText: 'نسخ النتيجة', chooseColor: 'اختر لون', showColorInfo: 'عرض معلومات اللون', selectedColor: 'اللون المختار', unavailable: 'الأداة غير متوفرة حالياً'
  };
  const [result, setResult] = useState<any>(null);
  const [countdownInterval, setCountdownInterval] = useState<NodeJS.Timeout | null>(null);
  const [gpaCourses, setGpaCourses] = useState<GPACourse[]>([{ grade: null, hours: null }]);
  const [selectedCategory, setSelectedCategory] = useState<string>('length');
  const [selectedFromUnit, setSelectedFromUnit] = useState('meter');
  const [selectedToUnit, setSelectedToUnit] = useState('kilometer');
  const [dateConversionType, setDateConversionType] = useState('gregorian-to-hijri');

  const englishUnitLabels: Record<string, string> = {
    meter: 'meter', kilometer: 'kilometer', centimeter: 'centimeter', millimeter: 'millimeter', foot: 'foot', inch: 'inch', yard: 'yard', mile: 'mile', nauticalMile: 'nautical mile',
    kilogram: 'kilogram', gram: 'gram', pound: 'pound', ounce: 'ounce', ton: 'ton', stone: 'stone', liter: 'liter', milliliter: 'milliliter', gallon: 'gallon', quart: 'quart', pint: 'pint', cup: 'cup', fluidOunce: 'fluid ounce', cubicMeter: 'cubic meter', cubicCentimeter: 'cubic centimeter', squareMeter: 'square meter', squareKilometer: 'square kilometer', squareCentimeter: 'square centimeter', squareFoot: 'square foot', squareInch: 'square inch', squareYard: 'square yard', acre: 'acre', hectare: 'hectare', units: 'ones', tens: 'tens', hundreds: 'hundreds', thousands: 'thousands', tenThousands: 'ten thousands', hundredThousands: 'hundred thousands', millions: 'millions', celsius: 'Celsius (°C)', fahrenheit: 'Fahrenheit (°F)', kelvin: 'Kelvin (K)'
  };
  const getUnitLabel = (unit: { value: string; label: string }) => language === 'en' ? englishUnitLabels[unit.value] ?? unit.label : unit.label;

  const getUnitsForCategory = (category: string) => {
    const unitOptions: { [key: string]: Array<{value: string, label: string}> } = {
      length: [
        { value: 'meter', label: 'متر' },
        { value: 'kilometer', label: 'كيلومتر' },
        { value: 'centimeter', label: 'سنتيمتر' },
        { value: 'millimeter', label: 'مليمتر' },
        { value: 'foot', label: 'قدم' },
        { value: 'inch', label: 'بوصة' },
        { value: 'yard', label: 'ياردة' },
        { value: 'mile', label: 'ميل' },
        { value: 'nauticalMile', label: 'ميل بحري' }
      ],
      weight: [
        { value: 'kilogram', label: 'كيلوجرام' },
        { value: 'gram', label: 'جرام' },
        { value: 'pound', label: 'رطل' },
        { value: 'ounce', label: 'أونصة' },
        { value: 'ton', label: 'طن' },
        { value: 'stone', label: 'ستون' }
      ],
      volume: [
        { value: 'liter', label: 'لتر' },
        { value: 'milliliter', label: 'مليلتر' },
        { value: 'gallon', label: 'جالون' },
        { value: 'quart', label: 'كوارت' },
        { value: 'pint', label: 'باينت' },
        { value: 'cup', label: 'كوب' },
        { value: 'fluidOunce', label: 'أونصة سائلة' },
        { value: 'cubicMeter', label: 'متر مكعب' },
        { value: 'cubicCentimeter', label: 'سنتيمتر مكعب' }
      ],
      area: [
        { value: 'squareMeter', label: 'متر مربع' },
        { value: 'squareKilometer', label: 'كيلومتر مربع' },
        { value: 'squareCentimeter', label: 'سنتيمتر مربع' },
        { value: 'squareFoot', label: 'قدم مربع' },
        { value: 'squareInch', label: 'بوصة مربعة' },
        { value: 'squareYard', label: 'ياردة مربعة' },
        { value: 'acre', label: 'فدان' },
        { value: 'hectare', label: 'هكتار' }
      ],
      numbers: [
        { value: 'units', label: 'آحاد' },
        { value: 'tens', label: 'عشرات' },
        { value: 'hundreds', label: 'مئات' },
        { value: 'thousands', label: 'آلاف' },
        { value: 'tenThousands', label: 'عشرات آلاف' },
        { value: 'hundredThousands', label: 'مئات آلاف' },
        { value: 'millions', label: 'ملايين' }
      ],
      temperature: [
        { value: 'celsius', label: 'مئوية (°C)' },
        { value: 'fahrenheit', label: 'فهرنهايت (°F)' },
        { value: 'kelvin', label: 'كلفن (K)' }
      ]
    };
    return unitOptions[category] || [];
  };

  useEffect(() => {
    return () => {
      if (countdownInterval) {
        clearInterval(countdownInterval);
      }
    };
  }, [countdownInterval]);

  const handleAgeCalculation = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const birthDate = formData.get("birthDate") as string;

    if (!birthDate) {
      alert(ui.missingBirthDate);
      return;
    }

    try { setResult(calculateAge(birthDate)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'ui.invalidBirthDate' }); }
  };

  const handleDateConversion = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const date = formData.get("date") as string;
    const type = formData.get("type") as string;

    if (!date) {
      alert(ui.missingDate);
      return;
    }

    try { setResult(convertDate(date, type)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'ui.dateConversionFailed' }); }
  };

  const handleBMICalculation = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const weight = parseFloat(formData.get("weight") as string);
    const height = parseFloat(formData.get("height") as string);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
      setResult({ error: ui.invalidBmi });
      return;
    }

    try { setResult(calculateBMI(weight, height)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'BMI calculation failed / تعذر حساب BMI' }); }
  };

  const handlePercentageCalculation = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const number = parseFloat(formData.get("number") as string);
    const total = parseFloat(formData.get("total") as string);

    if (!Number.isFinite(number) || !Number.isFinite(total) || total === 0) {
      setResult({ error: ui.invalidPercentage });
      return;
    }

    try { setResult(calculatePercentage(number, total)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'Percentage calculation failed / تعذر حساب النسبة' }); }
  };

  const handleRandomGeneration = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const min = Number(formData.get("min"));
    const max = Number(formData.get("max"));

    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || min > max) {
      setResult({ error: ui.invalidRandom });
      return;
    }

    try { setResult(generateRandomNumber(min, max)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'Random number generation failed / تعذر توليد الرقم العشوائي' }); }
  };

  const playNotificationSound = () => {
    // Create audio context for web audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

    // Create a pleasant bell sound using oscillators
    const createTone = (frequency: number, duration: number, delay: number = 0) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime + delay);
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0, audioContext.currentTime + delay);
      gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + delay + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + delay + duration);

      oscillator.start(audioContext.currentTime + delay);
      oscillator.stop(audioContext.currentTime + delay + duration);
    };

    // Play a sequence of bell tones
    createTone(523.25, 0.5, 0);    // C5
    createTone(659.25, 0.5, 0.2);  // E5
    createTone(783.99, 0.8, 0.4);  // G5
  };

  const handleCountdown = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const targetDateTime = formData.get("targetDateTime") as string;

    if (!targetDateTime) {
      setResult({ error: ui.missingTarget });
      return;
    }

    const targetDate = new Date(targetDateTime);
    if (Number.isNaN(targetDate.getTime()) || targetDate <= new Date()) {
      setResult({ error: ui.futureTarget });
      return;
    }

    if (countdownInterval) clearInterval(countdownInterval);

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        setResult({ finished: true });
        playNotificationSound();
        return true;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setResult({ days, hours, minutes, seconds, finished: false });
      return false;
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    setCountdownInterval(interval);
  };

  const handleDateDifference = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const date1 = formData.get("date1") as string;
    const date2 = formData.get("date2") as string;

    if (!date1 || !date2) {
      alert(ui.missingDates);
      return;
    }

    try { setResult(calculateDateDifference(date1, date2)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'ui.invalidDateDifference' }); }
  };

  const handleTaxCalculation = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const basePrice = parseFloat(formData.get("basePrice") as string);
    const taxRate = parseFloat(formData.get("taxRate") as string);

    if (isNaN(basePrice) || isNaN(taxRate) || basePrice < 0 || taxRate < 0) {
      alert(ui.invalidTax);
      return;
    }

    try { setResult(calculateTax(basePrice, taxRate)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'ui.invalidValues' }); }
  };

  const handleSqrtCalculation = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const number = parseFloat(formData.get("number") as string);

    if (!Number.isFinite(number) || number < 0) {
      setResult({ error: ui.invalidSqrt });
      return;
    }

    try { setResult(calculateSquareRoot(number)); }
    catch (error) { setResult({ error: error instanceof Error ? error.message : 'Square-root calculation failed / تعذر حساب الجذر' }); }
  };

  const handleGPACalculation = () => {
    const enteredCourses = gpaCourses.filter(course => course.grade !== null || course.hours !== null);
    const hasInvalidCourse = enteredCourses.some(course => course.grade === null || course.hours === null || course.hours <= 0);
    if (hasInvalidCourse) {
      setResult({ error: ui.invalidGpa });
      return;
    }
    const validCourses = enteredCourses as Array<{ grade: number; hours: number }>;

    if (validCourses.length === 0) {
      alert(ui.noCourses);
      return;
    }

    try { setResult(calculateGPA(validCourses)); }
    catch (error) { alert(error instanceof Error ? error.message : ui.invalidGpa); }
  };

  const addGPACourse = () => {
    setGpaCourses([...gpaCourses, { grade: null, hours: null }]);
  };

  const updateGPACourse = (index: number, field: 'grade' | 'hours', value: number | null) => {
    const newCourses = [...gpaCourses];
    newCourses[index][field] = value;
    setGpaCourses(newCourses);
  };

  const removeGPACourse = (index: number) => {
    if (gpaCourses.length > 1) {
      setGpaCourses(gpaCourses.filter((_, i) => i !== index));
    }
  };

  const renderCalculator = () => {
    if (toolId === "pdf-toolkit") {
      return <Suspense fallback={<div role="status" className="py-8 text-center text-sm text-slate-500">{t('pdf-toolkit.loading')}</div>}><PdfToolkit /></Suspense>;
    }

    if (specialToolIds.has(toolId)) {
      return <Suspense fallback={<div role="status" className="py-8 text-center text-sm text-slate-500">{t('tools.loading')}</div>}><SpecialToolContent toolId={toolId} /></Suspense>;
    }

    if (additionalToolIds.has(toolId)) {
      return <Suspense fallback={<div role="status" className="py-8 text-center text-sm text-slate-500">{t('tools.loading')}</div>}><AdditionalToolContent toolId={toolId} /></Suspense>;
    }

    if (extraToolIds.has(toolId)) {
      return <ExtraToolContent toolId={toolId} />;
    }

    switch (toolId) {
      case "age-calculator":
        return (
          <div className="space-y-4">
            <form onSubmit={handleAgeCalculation} className="space-y-4">
              <div>
                <Label htmlFor="age-birth-date">{ui.birthDate}</Label>
                <Input id="age-birth-date" type="date" name="birthDate" max={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)} required />
              </div>
              <Button type="submit" className="w-full">{ui.calculateAge}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-blue-800 mb-3">{ui.ageResult}</h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="text-2xl font-bold text-blue-600">{result.years}</div>
                      <div className="text-sm text-gray-600">{ui.year}</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="text-2xl font-bold text-blue-600">{result.months}</div>
                      <div className="text-sm text-gray-600">{ui.month}</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="text-2xl font-bold text-blue-600">{result.days}</div>
                      <div className="text-sm text-gray-600">{ui.day}</div>
                    </div>
                  </div>
                  <div className="mt-4 text-center text-blue-700">
                    <p><strong>{ui.totalDays}</strong> {result.totalDays.toLocaleString()} {ui.day}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "date-converter":
        return (
          <div className="space-y-4">
            <form onSubmit={handleDateConversion} className="space-y-4">
              <div>
                <Label htmlFor="date-converter-type">{ui.conversionType}</Label>
                <Select name="type" value={dateConversionType} onValueChange={(value) => { setDateConversionType(value); setResult(null); }}>
                  <SelectTrigger id="date-converter-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gregorian-to-hijri">{ui.gregorianToHijri}</SelectItem>
                    <SelectItem value="hijri-to-gregorian">{ui.hijriToGregorian}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="date-converter-date">{dateConversionType === 'gregorian-to-hijri' ? ui.gregorianDate : ui.hijriDate}</Label>
                {dateConversionType === 'gregorian-to-hijri'
                  ? <Input id="date-converter-date" type="date" name="date" required />
                  : <Input id="date-converter-date" type="text" name="date" inputMode="numeric" placeholder="1445-08-30" pattern="[0-9]{1,4}-[0-9]{2}-[0-9]{2}" required />}
              </div>
              <Button type="submit" className="w-full">{ui.convertDate}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <i className="fas fa-calendar-check text-emerald-600 text-2xl mb-3"></i>
                  <h4 className="font-semibold text-emerald-800 mb-2">{ui.conversionResult}</h4>
                  <p className="text-emerald-700">{result.convertedDate}</p>
                  <p className="text-sm text-emerald-600 mt-2">{ui.calendarNote}</p>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "bmi-calculator":
        return (
          <div className="space-y-4">
            <form onSubmit={handleBMICalculation} className="space-y-4">
              <div>
                <Label htmlFor="bmi-weight">{ui.weightKg}</Label>
                <Input id="bmi-weight" type="number" name="weight" placeholder="70" step="any" required />
              </div>
              <div>
                <Label htmlFor="bmi-height">{ui.heightCm}</Label>
                <Input id="bmi-height" type="number" name="height" placeholder="170" step="any" required />
              </div>
              <Button type="submit" className="w-full">{ui.calculateBmi}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">{result.bmi}</div>
                  <div className={`text-lg font-semibold mb-3 ${result.colorClass}`}>{result.category}</div>
                  <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
                    <p><strong>{ui.reference}</strong></p>
                    <p>{ui.underweight}</p>
                    <p>{ui.normalWeight}</p>
                    <p>{ui.overweight}</p>
                    <p>{ui.obesity}</p>
                    <p className="mt-2 text-xs">{language === 'en' ? 'BMI is an adult screening estimate, not a diagnosis; interpretation differs for children/teens, pregnancy, and high-muscle body types.' : 'BMI مؤشر فحص للبالغين وليس تشخيصًا؛ قد يختلف تفسيره للأطفال/المراهقين، أثناء الحمل، أو مع الكتلة العضلية العالية.'}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "percentage-calculator":
        return (
          <div className="space-y-4">
            <form onSubmit={handlePercentageCalculation} className="space-y-4">
              <div>
                <Label htmlFor="percentage-number">{ui.number}</Label>
                <Input id="percentage-number" type="number" name="number" placeholder="50" step="any" required />
              </div>
              <div>
                <Label htmlFor="percentage-total">{ui.total}</Label>
                <Input id="percentage-total" type="number" name="total" placeholder="200" step="any" required />
              </div>
              <Button type="submit" className="w-full">{ui.calculatePercentage}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{result.percentage}%</div>
                  <p className="text-purple-700">{result.calculation}</p>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "random-generator":
        return (
          <div className="space-y-4">
            <form onSubmit={handleRandomGeneration} className="space-y-4">
              <div>
                <Label htmlFor="random-min">{ui.minimum}</Label>
                <Input id="random-min" type="number" name="min" placeholder="1" required />
              </div>
              <div>
                <Label htmlFor="random-max">{ui.maximum}</Label>
                <Input id="random-max" type="number" name="max" placeholder="100" required />
              </div>
              <Button type="submit" className="w-full">{ui.generateRandom}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-red-600 mb-2">{result.number}</div>
                  <p className="text-red-700">{ui.randomBetween} {result.min} - {result.max}</p>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "countdown-timer":
        return (
          <div className="space-y-4">
            <form onSubmit={handleCountdown} className="space-y-4">
              <div>
                <Label htmlFor="countdown-target">{ui.targetDate}</Label>
                <Input id="countdown-target" type="datetime-local" name="targetDateTime" required />
              </div>
              <Button type="submit" className="w-full">{ui.startCountdown}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6">
                  {result.finished ? (
                    <div className="text-center animate-bounce">
                      <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                        <i className="fas fa-bell text-white text-4xl animate-pulse"></i>
                      </div>
                      <div role="alert" aria-live="assertive" className="text-2xl font-bold text-indigo-600 mb-2">{ui.timeUp}</div>
                      <div className="text-lg text-purple-600">{ui.countdownFinished}</div>
                    </div>
                  ) : (
                    <div className="text-center" role="status" aria-live="polite" aria-atomic="true">
                      {/* Clock Design */}
                      <div className="relative w-48 h-48 mx-auto mb-6">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-full shadow-2xl border-8 border-indigo-300"></div>

                        {/* Clock Numbers */}
                        <div className="absolute inset-4 rounded-full border-2 border-indigo-400">
                          {[12, 3, 6, 9].map((num, index) => (
                            <div
                              key={num}
                              className={`absolute text-sm font-bold text-indigo-700 ${
                                index === 0 ? 'top-2 left-1/2 transform -translate-x-1/2' :
                                index === 1 ? 'right-2 top-1/2 transform -translate-y-1/2' :
                                index === 2 ? 'bottom-2 left-1/2 transform -translate-x-1/2' :
                                'left-2 top-1/2 transform -translate-y-1/2'
                              }`}
                            >
                              {num}
                            </div>
                          ))}
                        </div>

                        {/* Clock Hands */}
                        <div className="absolute top-1/2 left-1/2 w-1 h-16 bg-indigo-600 origin-bottom transform -translate-x-1/2 -translate-y-full rounded-full animate-pulse"></div>
                        <div className="absolute top-1/2 left-1/2 w-0.5 h-12 bg-indigo-800 origin-bottom transform -translate-x-1/2 -translate-y-full rounded-full"></div>
                        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-indigo-600 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                      </div>

                      {/* Time Display */}
                      <div className="grid grid-cols-4 gap-3 mb-4">
                        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4 border border-indigo-200 shadow-md">
                          <div className="text-2xl font-bold text-indigo-600 mb-1">{result.days}</div>
                          <div className="text-xs text-indigo-500 font-medium">{ui.day}</div>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200 shadow-md">
                          <div className="text-2xl font-bold text-blue-600 mb-1">{result.hours}</div>
                          <div className="text-xs text-blue-500 font-medium">{ui.hour}</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200 shadow-md">
                          <div className="text-2xl font-bold text-purple-600 mb-1">{result.minutes}</div>
                          <div className="text-xs text-purple-500 font-medium">{ui.minute}</div>
                        </div>
                        <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4 border border-pink-200 shadow-md animate-pulse">
                          <div className="text-2xl font-bold text-pink-600 mb-1">{result.seconds}</div>
                          <div className="text-xs text-pink-500 font-medium">{ui.second}</div>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        <i className="fas fa-hourglass-half text-indigo-500 ml-2"></i>
                        {ui.countdownRunning} {result.days} {ui.day}, {result.hours} {ui.hour}, {result.minutes} {ui.minute}, {result.seconds} {ui.second}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "date-difference":
        return (
          <div className="space-y-4">
            <form onSubmit={handleDateDifference} className="space-y-4">
              <div>
                <Label htmlFor="date-difference-date1">{ui.firstDate}</Label>
                <Input id="date-difference-date1" type="date" name="date1" required />
              </div>
              <div>
                <Label htmlFor="date-difference-date2">{ui.secondDate}</Label>
                <Input id="date-difference-date2" type="date" name="date2" required />
              </div>
              <Button type="submit" className="w-full">{ui.calculateDifference}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-teal-600 mb-2">{result.days}</div>
                  <p className="text-teal-700 mb-3">{ui.day}</p>
                  <div className="bg-teal-50 rounded-lg p-3 text-sm">
                    <p className="text-teal-600"><strong>{ui.or}</strong> {result.weeks} {ui.week} و {result.remainingDays} {ui.days}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "tax-calculator":
        return (
          <div className="space-y-4">
            <form onSubmit={handleTaxCalculation} className="space-y-4">
              <div>
                <Label htmlFor="tax-base-price">{ui.basePrice}</Label>
                <Input id="tax-base-price" type="number" name="basePrice" placeholder="100" step="any" required />
              </div>
              <div>
                <Label htmlFor="tax-rate">{ui.taxRate}</Label>
                <Input id="tax-rate" type="number" name="taxRate" placeholder="15" step="any" required />
              </div>
              <Button type="submit" className="w-full">{ui.calculateTax}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card role="status" aria-live="polite">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-green-200">
                      <span className="text-gray-600">{ui.basePrice}:</span>
                      <span className="font-semibold">{result.basePrice}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-green-200">
                      <span className="text-gray-600">{ui.taxAmount} ({result.taxRate}%):</span>
                      <span className="font-semibold text-green-600">{result.taxAmount}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 text-lg font-bold text-green-800">
                      <span>{ui.totalPrice}</span>
                      <span>{result.totalPrice}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "sqrt-calculator":
        return (
          <div className="space-y-4">
            <form onSubmit={handleSqrtCalculation} className="space-y-4">
              <div>
                <Label htmlFor="sqrt-number">{ui.number}</Label>
                <Input id="sqrt-number" type="number" name="number" placeholder="16" min="0" step="any" required />
              </div>
              <Button type="submit" className="w-full">{ui.calculateSqrt}</Button>
            </form>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">{result.result}</div>
                  <p className="text-orange-700">√{result.number} = {result.result}</p>
                  <p className="text-sm text-orange-600 mt-2">{result.note}</p>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "gpa-calculator":
        return (
          <div className="space-y-4">
            <div className="space-y-4">
              {gpaCourses.map((course, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor={`gpa-grade-${index}`}>{ui.grade}</Label>
                      <Input
                        id={`gpa-grade-${index}`}
                        type="number"
                        placeholder="85"
                        min="0"
                        max="100"
                        value={course.grade ?? ""}
                        onChange={(e) => updateGPACourse(index, 'grade', (e.target.value === '' ? null : parseFloat(e.target.value)))}
                      />
                    </div>
                    <div>
                      <Label htmlFor={`gpa-hours-${index}`}>{ui.hours}</Label>
                      <Input
                        id={`gpa-hours-${index}`}
                        type="number"
                        placeholder="3"
                        min="1"
                        value={course.hours ?? ""}
                        onChange={(e) => updateGPACourse(index, 'hours', (e.target.value === '' ? null : parseFloat(e.target.value)))}
                      />
                    </div>
                  </div>
                  {gpaCourses.length > 1 && (
                    <Button
                      variant="destructive"
                      size="sm"
                      className="mt-2"
                      onClick={() => removeGPACourse(index)}
                    >
                      <i className="fas fa-trash ml-2"></i>
                      {ui.removeCourse}
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <div className="flex space-x-2 space-x-reverse">
              <Button variant="secondary" onClick={addGPACourse} className="flex-1">
                {ui.addCourse}
              </Button>
              <Button onClick={handleGPACalculation} className="flex-1">
                {ui.calculateGpa}
              </Button>
            </div>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-pink-600 mb-2">{result.gpa}</div>
                  <p className="text-pink-700 mb-3">{ui.gpa}</p>
                  <div className="bg-pink-50 rounded-lg p-3 text-sm">
                    <p className="text-gray-600"><strong>{ui.courseCount}</strong> {result.validCourses}</p>
                    <p className="text-gray-600"><strong>{ui.totalHours}</strong> {result.totalHours}</p>
                    <p className="text-xs text-gray-500 mt-2">{ui.approximateScale}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "unit-converter":
        return (
          <div className="space-y-4">
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const value = parseFloat(formData.get("value") as string);
              const category = formData.get("category") as string;
              const fromUnit = formData.get("fromUnit") as string;
              const toUnit = formData.get("toUnit") as string;

              if (!Number.isFinite(value)) {
                alert(ui.invalidValues);
                return;
              }

              const conversionResult = convertUnits(value, fromUnit, toUnit, category);
              setResult(conversionResult);
            }} className="space-y-4">
              <div>
                <Label htmlFor="unit-category">{ui.category}</Label>
                <Select
                  name="category"
                  value={selectedCategory}
                  onValueChange={(value) => {
                    const units = getUnitsForCategory(value);
                    setSelectedCategory(value);
                    setSelectedFromUnit(units[0]?.value ?? '');
                    setSelectedToUnit(units[1]?.value ?? units[0]?.value ?? '');
                    setResult(null);
                  }}
                >
                  <SelectTrigger id="unit-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="length">{ui.length}</SelectItem>
                    <SelectItem value="weight">{ui.weight}</SelectItem>
                    <SelectItem value="volume">{ui.volume}</SelectItem>
                    <SelectItem value="area">{ui.area}</SelectItem>
                    <SelectItem value="numbers">{ui.numbers}</SelectItem>
                    <SelectItem value="temperature">{ui.temperature}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="unit-from">{ui.from}</Label>
                  <Select name="fromUnit" value={selectedFromUnit} onValueChange={(value) => { setSelectedFromUnit(value); setResult(null); }}>
                    <SelectTrigger id="unit-from">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {getUnitsForCategory(selectedCategory).map((unit) => (
                        <SelectItem key={unit.value} value={unit.value}>
                          {getUnitLabel(unit)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="unit-to">{ui.to}</Label>
                  <Select name="toUnit" value={selectedToUnit} onValueChange={(value) => { setSelectedToUnit(value); setResult(null); }}>
                    <SelectTrigger id="unit-to">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {getUnitsForCategory(selectedCategory).map((unit) => (
                        <SelectItem key={unit.value} value={unit.value}>
                          {getUnitLabel(unit)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="unit-value">{ui.value}</Label>
                <Input id="unit-value" type="number" name="value" placeholder="1" step="any" required />
              </div>
              <Button type="submit" className="w-full">{ui.convertUnit}</Button>
            </form>

            {/* أمثلة سريعة للتحويلات الشائعة */}
            <div className="border-t pt-4 mt-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">{ui.commonConversions}</h4>
              <div className="grid grid-cols-2 gap-2">
                {selectedCategory === 'length' && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const result = convertUnits(1, 'meter', 'foot', 'length');
                        setResult(result);
                      }}
                    >
                      1 متر = قدم
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const result = convertUnits(1, 'kilometer', 'mile', 'length');
                        setResult(result);
                      }}
                    >
                      1 كم = ميل
                    </Button>
                  </>
                )}
                {selectedCategory === 'weight' && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const result = convertUnits(1, 'kilogram', 'pound', 'weight');
                        setResult(result);
                      }}
                    >
                      1 كيلو = رطل
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const result = convertUnits(1, 'ton', 'kilogram', 'weight');
                        setResult(result);
                      }}
                    >
                      1 طن = كيلو
                    </Button>
                  </>
                )}
                {selectedCategory === 'numbers' && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const result = convertUnits(100, 'units', 'hundreds', 'numbers');
                        setResult(result);
                      }}
                    >
                      100 آحاد = مئات
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const result = convertUnits(1000, 'units', 'thousands', 'numbers');
                        setResult(result);
                      }}
                    >
                      1000 آحاد = آلاف
                    </Button>
                  </>
                )}
              </div>
            </div>
            {result && !result.error && (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <div className="text-3xl font-bold text-cyan-600">{result.result}</div>
                    <div className="bg-cyan-50 rounded-lg p-4">
                      <div className="text-lg font-semibold text-cyan-800 mb-2">
                        {result.fromValue} {getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.fromUnit) && getUnitLabel(getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.fromUnit)!)}
                        = {result.result} {getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.toUnit) && getUnitLabel(getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.toUnit)!)}
                      </div>
                      <div className="text-sm text-cyan-600">
                        {selectedCategory === 'length' && ui.distanceConversion}
                        {selectedCategory === 'weight' && ui.weightConversion}
                        {selectedCategory === 'volume' && ui.volumeConversion}
                        {selectedCategory === 'area' && ui.areaConversion}
                        {selectedCategory === 'numbers' && ui.numberConversion}
                        {selectedCategory === 'temperature' && ui.temperatureConversion}
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigator.clipboard.writeText(`${result.fromValue} ${getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.fromUnit) && getUnitLabel(getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.fromUnit)!)} = ${result.result} ${getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.toUnit) && getUnitLabel(getUnitsForCategory(result.category || selectedCategory).find(u => u.value === result.toUnit)!)}`)}
                    >
                      <i className="fas fa-copy ml-2"></i>
                      {ui.copyResult}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            {result && result.error && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="pt-6 text-center">
                  <div className="text-red-600 font-semibold">{result.error}</div>
                  <p className="text-sm text-red-500 mt-2">{ui.sameCategoryHint}</p>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "password-generator":
        return (
          <div className="space-y-4">
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const length = parseInt(formData.get("length") as string) || 12;
              const options = {
                uppercase: formData.get("uppercase") === "on",
                lowercase: formData.get("lowercase") === "on",
                numbers: formData.get("numbers") === "on",
                symbols: formData.get("symbols") === "on",
                useWords: formData.get("useWords") === "on"
              };

              try { setResult(generatePassword(length, options)); }
              catch (error) { setResult({ error: error instanceof Error ? error.message : 'ui.invalidValues' }); }
            }} className="space-y-4">
              <div>
                <Label htmlFor="password-length">{ui.passwordLength}</Label>
                <Input id="password-length" type="number" name="length" min="4" max="50" defaultValue="12" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input type="checkbox" name="useWords" id="useWords" />
                  <Label htmlFor="useWords">{ui.readableWords}</Label>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input type="checkbox" name="uppercase" id="uppercase" defaultChecked />
                  <Label htmlFor="uppercase">{ui.uppercase}</Label>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input type="checkbox" name="lowercase" id="lowercase" defaultChecked />
                  <Label htmlFor="lowercase">{ui.lowercase}</Label>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input type="checkbox" name="numbers" id="numbers" defaultChecked />
                  <Label htmlFor="numbers">{ui.numbersOption}</Label>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input type="checkbox" name="symbols" id="symbols" />
                  <Label htmlFor="symbols">{ui.symbols}</Label>
                </div>
              </div>
              <Button type="submit" className="w-full">{ui.generatePassword}</Button>
            </form>
            <p className="text-xs text-gray-500">{ui.passwordHint}</p>
            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && !result.error && !result.loading && (
              <Card>
                <CardContent className="pt-6">
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <div className="font-mono text-lg text-center break-all">{result.password}</div>
                  </div>
                  <div className="text-center space-y-3">
                    <div className={`text-lg font-semibold ${
                      result.strength >= 90 ? 'text-emerald-600' :
                      result.strength >= 75 ? 'text-green-600' :
                      result.strength >= 60 ? 'text-blue-600' :
                      result.strength >= 40 ? 'text-yellow-600' :
                      result.strength >= 25 ? 'text-orange-600' : 'text-red-600'
                    }`}>
                      {ui.passwordStrength} {result.strengthText} ({result.strength}%)
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 text-sm">
                      <p><strong>{ui.type}</strong> {result.type === 'word-based' ? ui.wordBased : ui.random}</p>
                      <p><strong>{ui.lengthLabel}</strong> {result.length} {ui.characters}</p>
                      <div className="mt-2">
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              result.strength >= 75 ? 'bg-green-500' :
                              result.strength >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${result.strength}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigator.clipboard.writeText(result.password)}
                    >
                      <i className="fas fa-copy ml-2"></i>
                      {ui.copyPassword}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "text-encoder":
        return (
          <div className="space-y-4">
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const text = formData.get("text") as string;
              const method = formData.get("method") as string;
              const operation = formData.get("operation") as string;

              if (!text.trim()) {
                alert(ui.missingText);
                return;
              }

              try {
                const processedText = operation === 'auto' ? decodeText(text, 'auto', language) : operation === 'encode' ? encodeText(text, method) : decodeText(text, method, language);
                setResult({ original: text, processed: processedText, method: operation === 'auto' ? 'auto' : method, operation });
              } catch (error) {
                setResult({ error: error instanceof Error ? error.message : ui.invalidValues });
              }
            }} className="space-y-4">
              <div>
                <Label htmlFor="encoder-text">{ui.textToProcess}</Label>
                <Input
                  id="encoder-text"
                  name="text"
                  placeholder={ui.textPlaceholder}
                  required
                />
              </div>
              <div>
                <Label htmlFor="encoder-method">{ui.encodingType}</Label>
                <Select name="method" defaultValue="caesar">
                  <SelectTrigger id="encoder-method">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="caesar">{language === 'en' ? 'Caesar' : 'قيصر (Caesar)'}</SelectItem>
                    <SelectItem value="lol">{language === 'en' ? 'LOL (letters to numbers)' : 'LOL (حروف لأرقام)'}</SelectItem>
                    <SelectItem value="base64">Base64</SelectItem>
                    <SelectItem value="reverse">{language === 'en' ? 'Reverse text' : 'عكس النص'}</SelectItem>
                    <SelectItem value="atbash">{language === 'en' ? 'Atbash' : 'أتباش (Atbash)'}</SelectItem>
                    <SelectItem value="bmo">{language === 'en' ? 'BMO reversible Base64 encoding (not encryption)' : 'ترميز BMO القابل للعكس (ليس تشفيرًا)'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="encoder-operation">{ui.operation}</Label>
                <Select name="operation" defaultValue="encode">
                  <SelectTrigger id="encoder-operation">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="encode">{ui.encode}</SelectItem>
                    <SelectItem value="decode">{ui.decode}</SelectItem>
                    <SelectItem value="auto">{ui.autoDetector}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full">{ui.processText}</Button>
            </form>

            {/* قسم إدارة أكواد الكاشف التلقائي */}
            <div className="border-t pt-4 mt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-violet-800">{ui.detectorManagement}</h3>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    const code = generateDetectorCode();
                    setResult({ type: 'detector-code', code, isValid: true });
                  }}
                >
                  {ui.newCode}
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <Input
                  placeholder={ui.activationCode}
                  onBlur={(e) => {
                    const code = e.target.value;
                    if (code && code.startsWith('DTC-')) {
                      const isValid = validateDetectorCode(code);
                      setResult({ type: 'detector-validation', code, isValid });
                    }
                  }}
                />
              </div>
            </div>

            {result && result.type === 'detector-code' && (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <div className="text-green-800 font-semibold">{ui.codeCreated}</div>
                    <div className="bg-white p-3 rounded border font-mono text-lg">{result.code}</div>
                    <p className="text-sm text-green-700">{ui.saveCode}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigator.clipboard.writeText(result.code)}
                    >
                      {ui.copyCode}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {result && result.type === 'detector-validation' && (
              <Card className={result.isValid ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className={`font-semibold ${result.isValid ? 'text-green-800' : 'text-red-800'}`}>
                      {result.isValid ? ui.validCode : ui.invalidCode}
                    </div>
                    <p className={`text-sm mt-2 ${result.isValid ? 'text-green-700' : 'text-red-700'}`}>
                      {result.isValid ? ui.detectorReady : ui.checkCode}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {result?.error && <Card role="alert" className="border-red-200 bg-red-50"><CardContent className="pt-4 text-sm text-red-800">{result.error}</CardContent></Card>}
            {result && result.original && (
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-semibold text-violet-700">{ui.originalText}</Label>
                      <div className="bg-gray-50 p-3 rounded border text-sm break-all">{result.original}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-semibold text-violet-700">
                        {ui.result} ({result.method} - {result.operation === 'encode' ? ui.encode : result.operation === 'auto' ? ui.autoDetector : ui.decode}):
                      </Label>
                      <div className="bg-violet-50 p-3 rounded border text-sm break-all font-mono whitespace-pre-wrap">{result.processed}</div>
                    </div>
                    {result.method === 'bmo' && result.operation === 'encode' && (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <div className="text-orange-600 font-semibold">{ui.advancedBmo}</div>
                        </div>
                        <p className="text-sm text-orange-700 mt-2">
                          {ui.advancedBmoHint}
                        </p>
                      </div>
                    )}
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigator.clipboard.writeText(result.processed)}
                    >
                      <i className="fas fa-copy ml-2"></i>
                      {ui.copyResult}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "color-palette":
        return (
          <div className="space-y-4">
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              const color = formData.get("color") as string;

              setResult({ original: color, hex: color, rgb: convertColor(color, 'hex', 'rgb') });
            }} className="space-y-4">
              <div>
                <Label htmlFor="color-palette-input">{ui.chooseColor}</Label>
                <input id="color-palette-input"
                  type="color"
                  name="color"
                  defaultValue="#3b82f6"
                  className="w-full h-12 rounded border"
                />
              </div>
              <Button type="submit" className="w-full">{ui.showColorInfo}</Button>
            </form>
            {result && (
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div
                        className="w-16 h-16 rounded border shadow-lg"
                        style={{ backgroundColor: result.original }}
                      ></div>
                      <div>
                        <p className="font-semibold">{ui.selectedColor}</p>
                        <div className="text-sm space-y-1">
                          <p><strong>Hex:</strong> {result.original}</p>
                          <p><strong>RGB:</strong> {result.rgb}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      default:
        return <div className="p-6"><p>{ui.unavailable}</p></div>;
    }
  };

  const getToolTitle = () => {
    const titleKey = `${toolId}.title`;
    const translated = t(titleKey);
    return translated === titleKey ? t("tools.genericTitle") : translated;
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className={`max-h-[90vh] overflow-y-auto ${toolId === 'pdf-toolkit' || additionalToolIds.has(toolId) ? 'max-w-3xl' : 'max-w-md'}`}>
        <DialogHeader>
          <DialogTitle>{getToolTitle()}</DialogTitle>
          <DialogDescription>{t(`${toolId}.desc`)}</DialogDescription>
        </DialogHeader>
        <Button type="button" variant="outline" size="sm" className="w-fit" onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}>
          {language === 'ar' ? 'English' : 'العربية'}
        </Button>
        {renderCalculator()}
      </DialogContent>
    </Dialog>
  );
}
