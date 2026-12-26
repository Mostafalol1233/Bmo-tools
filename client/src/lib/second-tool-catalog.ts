import {
  AlignLeft, AudioLines, BookOpen, Brush, CheckCircle2, Columns2, Copy, Crop, FileImage, KeyRound,
  FileText, Film, FlipHorizontal, Grid2X2, Image, Info, ListOrdered, Maximize2,
  Palette, Play, RotateCw, Scissors, ShieldCheck, SlidersHorizontal, Sun,
  FileSignature, Stamp, Table2, TextCursorInput, Video, VolumeX, WandSparkles, MonitorUp, Wrench, type LucideIcon,
} from 'lucide-react';
import type { ToolItem } from '@/components/tool-card';
import manifest from '@/lib/second-tool-manifest.json';

export type Pair = { en: string; ar: string };
export type FieldType = 'text' | 'number' | 'textarea' | 'select' | 'color' | 'password';
export type FieldOption = { value: string; label: Pair };
export type SecondField = {
  key: string;
  label: Pair;
  type: FieldType;
  defaultValue?: string;
  placeholder?: Pair;
  min?: number;
  max?: number;
  step?: number;
  autoComplete?: string;
  options?: FieldOption[];
};
export type SecondTool = {
  id: string;
  group: string;
  op: string;
  form: string;
  accept: string;
  files: number;
  title: Pair;
  description: Pair;
  fields: SecondField[];
  icon: LucideIcon;
  category: string;
  titleKey: string;
  descKey: string;
  searchTerms: string[];
};
export type SecondToolGroup = {
  slug: string;
  title: Pair;
  description: Pair;
  intro: Pair;
};

const P = (en: string, ar: string): Pair => ({ en, ar });
const text = (key: string, en: string, ar: string, value = '', placeholder?: Pair): SecondField => ({ key, label: P(en, ar), type: 'text', defaultValue: value, placeholder });
const area = (key: string, en: string, ar: string, value = '', placeholder?: Pair): SecondField => ({ key, label: P(en, ar), type: 'textarea', defaultValue: value, placeholder });
const number = (key: string, en: string, ar: string, value: string, min = 0, max = 100000, step = 1): SecondField => ({ key, label: P(en, ar), type: 'number', defaultValue: value, min, max, step });
const color = (key: string, en: string, ar: string, value = '#ffffff'): SecondField => ({ key, label: P(en, ar), type: 'color', defaultValue: value });
const password = (key: string, en: string, ar: string, autoComplete: string): SecondField => ({ key, label: P(en, ar), type: 'password', defaultValue: '', autoComplete });
const select = (key: string, en: string, ar: string, options: Array<[string, string, string]>, value = options[0]?.[0] ?? ''): SecondField => ({ key, label: P(en, ar), type: 'select', defaultValue: value, options: options.map(([v, a, b]) => ({ value: v, label: P(a, b) })) });
const angleOptions: Array<[string, string, string]> = [['90', '90° clockwise', '90° مع عقارب الساعة'], ['180', '180°', '180°'], ['270', '270° clockwise', '270° مع عقارب الساعة']];
const positionOptions: Array<[string, string, string]> = [['bottom-right', 'Bottom right', 'أسفل اليمين'], ['bottom-left', 'Bottom left', 'أسفل اليسار'], ['top-right', 'Top right', 'أعلى اليمين'], ['top-left', 'Top left', 'أعلى اليسار'], ['center', 'Center', 'الوسط']];

const formProfiles: Record<string, SecondField[]> = {
  none: [],
  imageWebp: [number('quality', 'WebP quality (0–1)', 'جودة WebP (من 0 إلى 1)', '0.8', 0, 1, 0.05), number('maxWidth', 'Maximum width (px)', 'أقصى عرض (بكسل)', '10000', 1, 10000), number('maxHeight', 'Maximum height (px)', 'أقصى ارتفاع (بكسل)', '10000', 1, 10000)],
  imageQuality: [number('quality', 'JPEG/WebP quality (0.1–1)', 'جودة JPEG/WebP (0.1–1)', '0.92', 0.1, 1, 0.01)],
  renderPages: [text('pages', 'Pages to render', 'الصفحات المطلوب تحويلها', 'all', P('e.g. 1-3,5 or all', 'مثال: 1-3،5 أو all')), select('scale', 'Render scale', 'دقة العرض', [['1', 'Standard (1×)', 'قياسية (1×)'], ['1.5', 'High (1.5×)', 'مرتفعة (1.5×)'], ['2', 'Very high (2×)', 'عالية جدًا (2×)']], '1.5')],
  pdfExtractImages: [text('pages', 'Pages to scan', 'الصفحات المطلوب فحصها', 'all', P('e.g. 1-3,5 or all', 'مثال: 1-3،5 أو all'))],
  pdfTextSearch: [text('phrase', 'Literal phrase to search', 'العبارة الحرفية للبحث'), text('pages', 'Pages to search', 'الصفحات المطلوب البحث فيها', 'all', P('e.g. 1-3,5 or all', 'مثال: 1-3،5 أو all')), select('caseSensitive', 'Case sensitive', 'مطابقة حالة الأحرف', [['no', 'No', 'لا'], ['yes', 'Yes', 'نعم']], 'no')],
  splitPages: [area('groups', 'Page groups (separate with semicolons)', 'مجموعات الصفحات (افصل بينها بفاصلة منقوطة)', '', P('1-3; 4-7; 8-end', '1-3؛ 4-7؛ 8-end'))],
  pageList: [text('pages', 'Page numbers', 'أرقام الصفحات', '1', P('e.g. 1,3-5', 'مثال: 1،3-5'))],
  pageOrder: [text('order', 'New page order', 'ترتيب الصفحات الجديد', '1,2,3', P('List every page once, e.g. 3,1,2', 'اكتب كل صفحة مرة، مثال: 3،1،2'))],
  pdfInterleave: [select('backOrder', 'Back-page scan order', 'ترتيب مسح الصفحات الخلفية', [['forward', 'Already in document order', 'مرتبة بالفعل حسب ترتيب المستند'], ['reverse', 'Scanned in reverse order', 'ممسوحة بترتيب معكوس']], 'forward')],
  pdfNUp: [select('pagesPerSheet', 'Pages per sheet', 'عدد الصفحات في الورقة', [['2', '2 pages (side by side)', 'صفحتان (جنبًا إلى جنب)'], ['4', '4 pages (2 × 2)', '4 صفحات (2 × 2)']], '2'), select('paper', 'Paper size', 'مقاس الورق', [['a4', 'A4', 'A4'], ['letter', 'Letter', 'Letter']], 'a4'), select('orientation', 'Sheet orientation', 'اتجاه الورقة', [['auto', 'Automatic', 'تلقائي'], ['portrait', 'Portrait', 'عمودي'], ['landscape', 'Landscape', 'أفقي']], 'auto'), number('gap', 'Gap (PDF points)', 'الفاصل (نقاط PDF)', '12', 0, 72, 1)],
  pdfBooklet: [select('paper', 'Paper size', 'مقاس الورق', [['a4', 'A4', 'A4'], ['letter', 'Letter', 'Letter']], 'a4'), number('gap', 'Outer and center margins (PDF points)', 'الهوامش والفاصل (نقاط PDF)', '12', 0, 72, 1)],
  pdfLongImage: [number('width', 'Output width (px)', 'عرض الصورة الناتجة (بكسل)', '1000', 320, 2400, 50)],
  duplicatePages: [number('copies', 'Copies of each page', 'عدد نسخ كل صفحة', '2', 2, 100)],
  pdfRotate: [text('pages', 'Pages to rotate', 'الصفحات المطلوب تدويرها', 'all', P('e.g. 1-3,5 or all', 'مثال: 1-3،5 أو all')), select('rotation', 'Clockwise rotation', 'التدوير مع عقارب الساعة', angleOptions, '90')],
  pageNumbers: [number('start', 'Starting number', 'رقم البداية', '1', 1, 999999), number('fontSize', 'Font size', 'حجم الخط', '12', 6, 36), select('position', 'Position', 'الموضع', positionOptions, 'bottom-right')],
  batesNumbering: [text('prefix', 'Bates prefix', 'بادئة Bates', 'BMO-'), number('start', 'Starting number', 'رقم البداية', '1', 1, 999999999), number('digits', 'Minimum digits', 'عدد الخانات الأدنى', '6', 1, 20), text('format', 'Format ({prefix}, {number})', 'التنسيق ({prefix}، {number})', '{prefix}{number}'), number('fontSize', 'Font size', 'حجم الخط', '10', 6, 36), select('position', 'Position', 'الموضع', positionOptions, 'bottom-right')],
  watermark: [text('watermark', 'Watermark text', 'نص العلامة المائية', 'DRAFT'), number('opacity', 'Opacity (%)', 'الشفافية (%)', '22', 5, 60), number('fontSize', 'Font size', 'حجم الخط', '48', 12, 100)],
  pdfImageWatermark: [number('opacity', 'Opacity (%)', 'الشفافية (%)', '30', 0, 100, 1), number('widthPct', 'Image width (% of page)', 'عرض الصورة (% من الصفحة)', '25', 5, 80, 1), select('position', 'Position', 'الموضع', positionOptions, 'center')],
  headerFooter: [text('header', 'Header text (optional)', 'نص الترويسة (اختياري)'), text('footer', 'Footer text (optional)', 'نص التذييل (اختياري)'), select('numberPages', 'Add page number to footer', 'إضافة رقم الصفحة إلى التذييل', [['no', 'No', 'لا'], ['yes', 'Yes', 'نعم']], 'no')],
  blankPages: [number('beforePage', 'Insert before page number', 'أدرج قبل رقم الصفحة', '1', 1, 100000), number('count', 'Blank pages to insert', 'عدد الصفحات الفارغة', '1', 1, 20)],
  pdfMargins: [number('margin', 'Crop margin (PDF points)', 'مقدار القص (نقاط PDF)', '24', 0, 300)],
  pdfMetadata: [text('title', 'Title', 'العنوان'), text('author', 'Author', 'المؤلف'), text('subject', 'Subject', 'الموضوع'), text('keywords', 'Keywords (comma-separated)', 'كلمات مفتاحية (مفصولة بفواصل)')],
  pdfFormValues: [area('values', 'Field values as JSON', 'قيم الحقول بصيغة JSON', '{}', P('{"field-name":"value"}', '{"اسم-الحقل":"القيمة"}'))],
  pdfQuality: [select('scale', 'Render scale', 'دقة العرض', [['0.7', 'Low (smaller)', 'منخفضة (أصغر)'], ['1', 'Balanced', 'متوازنة'], ['1.4', 'High (larger)', 'مرتفعة (أكبر)']], '0.7'), number('quality', 'JPEG quality (%)', 'جودة JPEG (%)', '72', 25, 95)],
  pdfTargetSize: [number('targetMiB', 'Target output size (MiB)', 'حجم الإخراج المستهدف (ميبيبايت)', '5', 0.1, 64, 0.1)],
  pdfProtect: [password('password', 'New PDF password', 'كلمة مرور PDF الجديدة', 'new-password'), password('confirmPassword', 'Confirm password', 'تأكيد كلمة المرور', 'new-password')],
  pdfUnlock: [password('password', 'Current PDF password', 'كلمة مرور PDF الحالية', 'current-password')],
  textInput: [area('text', 'Text to convert', 'النص المطلوب تحويله', '', P('Paste or type your content here…', 'الصق المحتوى أو اكتبه هنا…'))],
  epubSource: [text('title', 'Book title', 'عنوان الكتاب', 'My book'), text('language', 'Language tag', 'رمز اللغة', 'en', P('e.g. en, ar, en-US', 'مثال: en أو ar أو en-US')), select('format', 'Source format', 'صيغة المصدر', [['text', 'Plain text', 'نص عادي'], ['markdown', 'Basic Markdown', 'Markdown أساسي']], 'text'), area('source', 'Book content', 'محتوى الكتاب', '', P('Paste text or basic Markdown…', 'الصق نصًا أو Markdown أساسيًا…'))],
  sheetName: [text('sheet', 'Worksheet name (blank = first sheet)', 'اسم الورقة (اتركه فارغًا لاختيار الأولى)')],
  sqlTableName: [text('tableName', 'SQL table name', 'اسم جدول SQL', 'data')],
  splitRows: [number('rowsPerFile', 'Rows per output file', 'عدد الصفوف في كل ملف', '500', 1, 100000)],
  csvFilter: [text('filterColumn', 'Filter column heading (optional)', 'عنوان عمود التصفية (اختياري)'), text('contains', 'Keep rows containing (optional)', 'احتفظ بالصفوف التي تحتوي على (اختياري)'), text('sortColumn', 'Sort by column heading (optional)', 'رتّب حسب عنوان عمود (اختياري)'), select('sortDirection', 'Sort direction', 'اتجاه الترتيب', [['asc', 'A to Z / low to high', 'أ إلى ي / تصاعدي'], ['desc', 'Z to A / high to low', 'ي إلى أ / تنازلي']], 'asc')],
  csvKey: [text('keyColumn', 'Key column heading', 'عنوان عمود المفتاح')],
  csvJoin: [text('leftKey', 'Key column in first file', 'عمود المفتاح في الملف الأول'), text('rightKey', 'Key column in second file', 'عمود المفتاح في الملف الثاني'), select('joinType', 'Join type', 'نوع الربط', [['left', 'Left (keep all first-file rows)', 'أيسر (احتفظ بكل صفوف الملف الأول)'], ['inner', 'Inner (matching rows only)', 'داخلي (الصفوف المتطابقة فقط)'], ['full', 'Full (keep unmatched rows from both)', 'كامل (احتفظ بالصفوف غير المتطابقة من الملفين)']], 'left')],
  imageCrop: [number('x', 'Left (px)', 'من اليسار (بكسل)', '0'), number('y', 'Top (px)', 'من الأعلى (بكسل)', '0'), number('width', 'Crop width (px; 0 = full)', 'عرض القص (بكسل؛ 0 = كامل)', '0'), number('height', 'Crop height (px; 0 = full)', '0 = كامل', '0')],
  imageCircleCrop: [],
  imageBatchCrop: [select('aspectRatio', 'Aspect ratio', 'نسبة الأبعاد', [['1:1', '1:1 square', '1:1 مربع'], ['4:3', '4:3 landscape', '4:3 أفقي'], ['3:4', '3:4 portrait', '3:4 رأسي'], ['16:9', '16:9 landscape', '16:9 أفقي'], ['9:16', '9:16 portrait', '9:16 رأسي']], '1:1')],
  imageBase64: [select('format', 'Output type', 'نوع الإخراج', [['base64', 'Base64 text', 'نص Base64'], ['data-url', 'Image data URL', 'رابط بيانات الصورة'], ['html-img', 'Standalone HTML image', 'صورة HTML مستقلة']], 'data-url')],
  imageHalftone: [number('cellSize', 'Dot spacing (px)', 'المسافة بين النقاط (بكسل)', '10', 8, 40, 1), color('inkColor', 'Dot color', 'لون النقاط', '#111827'), color('paperColor', 'Paper color', 'لون الخلفية', '#ffffff')],
  passportGrid: [select('photoSize', 'Photo dimensions', 'أبعاد الصورة', [['us-2x2', '2 × 2 in (US-style)', '2 × 2 بوصة (النمط الأمريكي)'], ['35x45mm', '35 × 45 mm', '35 × 45 مم'], ['50x70mm', '50 × 70 mm', '50 × 70 مم']], 'us-2x2'), select('sheetSize', 'Paper size', 'حجم الورق', [['4x6in', '4 × 6 in photo paper', 'ورق صور 4 × 6 بوصة'], ['5x7in', '5 × 7 in', '5 × 7 بوصة'], ['a4', 'A4', 'A4'], ['letter', 'US Letter', 'خطاب أمريكي']], '4x6in'), number('copies', 'Number of copies', 'عدد النسخ', '6', 1, 100), number('gapMm', 'Spacing (mm)', 'المسافة (مم)', '2', 0, 10, 0.5)],
  imageAscii: [number('columns', 'Output width (characters)', 'عرض الإخراج (عدد الأحرف)', '100', 20, 240, 1), select('ramp', 'Character set', 'مجموعة الأحرف', [['classic', 'Classic', 'كلاسيكي'], ['blocks', 'Block shades', 'تظليل بالمربعات'], ['dots', 'Dots', 'نقاط']], 'classic'), select('brightness', 'Brightness', 'السطوع', [['normal', 'Normal', 'عادي'], ['inverted', 'Inverted', 'معكوس']], 'normal')],
  imageDuplicates: [number('maxDistance', 'Maximum hash distance (0–64)', 'أقصى مسافة للبصمة (0–64)', '6', 0, 64, 1), select('format', 'Report format', 'صيغة التقرير', [['txt', 'Text report', 'تقرير نصي'], ['json', 'JSON report', 'تقرير JSON']], 'txt')],
  spriteSheet: [number('cellWidth', 'Cell width (px)', 'عرض الخلية (بكسل)', '128', 16, 512, 1), number('cellHeight', 'Cell height (px)', 'ارتفاع الخلية (بكسل)', '128', 16, 512, 1), number('columns', 'Grid columns', 'أعمدة الشبكة', '8', 1, 16, 1), number('gapPx', 'Spacing (px)', 'المسافة (بكسل)', '0', 0, 32, 1), select('fit', 'Image fit', 'ملاءمة الصورة', [['contain', 'Contain, no crop', 'احتواء دون قص'], ['cover', 'Cover and center-crop', 'ملء مع قص مركزي'], ['stretch', 'Stretch to cell', 'تمديد لملء الخلية']], 'contain'), select('background', 'Sheet background', 'خلفية الورقة', [['transparent', 'Transparent', 'شفافة'], ['white', 'White', 'بيضاء']], 'transparent')],
  socialImagePack: [select('fit', 'Image fit', 'ملاءمة الصورة', [['cover', 'Cover and center-crop', 'ملء مع قص مركزي'], ['contain', 'Contain, no crop', 'احتواء دون قص'], ['stretch', 'Stretch to size', 'تمديد للحجم']], 'cover'), color('background', 'Letterbox background', 'لون الخلفية', '#ffffff')],
  imageRotate: [select('angle', 'Rotation', 'زاوية التدوير', angleOptions, '90')],
  imageBatchRotate: [select('angle', 'Rotation', 'زاوية التدوير', angleOptions, '90')],
  imageBatchRotateFree: [number('degrees', 'Rotation (0–359°)', 'التدوير (0–359°)', '45', 0, 359, 1)],
  imageBatchFilter: [select('filter', 'Filter', 'الفلتر', [['grayscale', 'Grayscale', 'تدرجات رمادية'], ['sepia', 'Sepia', 'سيبيا'], ['invert', 'Invert colors', 'عكس الألوان']], 'grayscale'), number('amount', 'Filter amount (%)', 'قوة الفلتر (%)', '100', 0, 100, 1)],
  imageBatchPadding: [number('padding', 'Padding (px)', 'المساحة الإضافية (بكسل)', '24', 0, 500, 1), color('color', 'Canvas color', 'لون المساحة', '#ffffff')],
  imageBatchRounded: [number('radius', 'Corner radius (px)', 'نصف قطر الزاوية (بكسل)', '32', 0, 500, 1)],
  imageBatchFillBackground: [color('color', 'Background color', 'لون الخلفية', '#ffffff')],
  imageBatchBrightness: [number('amount', 'Brightness (%)', 'السطوع (%)', '100', 0, 300, 1)],
  imageBatchContrast: [number('amount', 'Contrast (%)', 'التباين (%)', '100', 0, 300, 1)],
  imageBatchSaturation: [number('amount', 'Saturation (%)', 'التشبع (%)', '100', 0, 300, 1)],
  imageBatchHue: [number('degrees', 'Hue shift (−180° to 180°)', 'إزاحة درجة اللون (−180° إلى 180°)', '45', -180, 180, 1)],
  imageBatchBlur: [number('radius', 'Blur radius (px)', 'نصف قطر التمويه (بكسل)', '5', 0, 30, 1)],
  imageBatchPixelate: [number('block', 'Pixel block size (px)', 'حجم كتلة البكسل (بكسل)', '12', 2, 80, 1)],
  imageBatchTrimTransparent: [number('alphaThreshold', 'Minimum alpha to keep (0–254)', 'أدنى ألفا للاحتفاظ بالبكسل (0–254)', '0', 0, 254, 1)],
  imageBatchRemoveMetadata: [],
  imageBatchAlphaMask: [],
  imageBatchColorReplace: [color('targetColor', 'Color to replace', 'اللون المطلوب استبداله', '#00ff00'), color('replacementColor', 'Replacement color', 'اللون البديل', '#ffffff'), number('tolerance', 'RGB distance tolerance (0–442)', 'هامش مسافة RGB (0–442)', '35', 0, 442, 1)],
  imageBatchChromaKey: [color('color', 'Color to make transparent', 'اللون المطلوب جعله شفافًا', '#00ff00'), number('tolerance', 'Color tolerance', 'هامش اللون', '45', 0, 180, 1)],
  imageBatchSharpen: [],
  imageBatchThreshold: [number('threshold', 'Luminance cutoff (0–255)', 'حد السطوع (0–255)', '128', 0, 255, 1)],
  imageBatchDuotone: [color('shadow', 'Shadow color', 'لون الظلال', '#1d4ed8'), color('highlight', 'Highlight color', 'لون الإضاءات', '#fef3c7')],
  imageBatchPosterize: [number('levels', 'Color levels per channel (2–16)', 'درجات اللون لكل قناة (2–16)', '5', 2, 16, 1)],
  imageBatchGamma: [number('gamma', 'Gamma (0.1–4)', 'جاما (0.1–4)', '1.2', 0.1, 4, 0.1)],
  imageBatchSolarize: [number('threshold', 'Solarize threshold (0–255)', 'حد السولاريز (0–255)', '128', 0, 255, 1)],
  imageBatchEmboss: [],
  imageBatchEdge: [number('threshold', 'Edge visibility threshold (0–255)', 'حد ظهور الحواف (0–255)', '32', 0, 255, 1)],
  imageBatchGrain: [number('strength', 'Grain strength (%)', 'قوة التحبب (%)', '35', 0, 100, 1)],
  imageBatchPhotoFilter: [select('filter', 'Photo filter', 'فلتر الصورة', [['noir', 'Noir', 'أبيض وأسود سينمائي'], ['warm', 'Warm', 'دافئ'], ['cool', 'Cool', 'بارد'], ['matte', 'Matte', 'مطفي'], ['vintage', 'Vintage', 'كلاسيكي']], 'warm')],
  imageBatchSketch: [number('threshold', 'Sketch line threshold (0–255)', 'حد خطوط الرسم (0–255)', '28', 0, 255, 1)],
  imageBatchVignette: [number('strength', 'Vignette strength (%)', 'قوة التظليل (%)', '55', 0, 100, 1)],
  imageFlip: [select('axis', 'Flip direction', 'اتجاه القلب', [['horizontal', 'Horizontal', 'أفقي'], ['vertical', 'Vertical', 'عمودي']])],
  imageWatermark: [text('text', 'Watermark text', 'نص العلامة المائية', '©'), color('color', 'Text color', 'لون النص', '#ffffff'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '36', 8, 160), select('position', 'Placement', 'الموضع', positionOptions)],
  imageText: [area('text', 'Caption', 'التعليق النصي', '', P('Type your caption', 'اكتب تعليقك')), color('color', 'Text color', 'لون النص', '#ffffff'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '42', 10, 180), select('position', 'Placement', 'الموضع', positionOptions, 'bottom-right')],
  imageCaptionBar: [area('text', 'Caption', 'التعليق النصي', '', P('Type a caption; separate paragraphs with line breaks', 'اكتب التعليق وافصل الفقرات بأسطر جديدة')), select('position', 'Caption bar placement', 'موضع شريط التعليق', [['bottom', 'Below the image', 'أسفل الصورة'], ['top', 'Above the image', 'أعلى الصورة']], 'bottom'), color('textColor', 'Text color', 'لون النص', '#ffffff'), color('background', 'Bar color', 'لون الشريط', '#111827'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '42', 8, 180)],
  imageAdjust: [number('amount', 'Effect amount', 'قوة التأثير', '1.2', 0, 3, 0.1)],
  imageThreshold: [number('threshold', 'Luminance cutoff (0–255)', 'حد السطوع (0–255)', '128', 0, 255, 1)],
  imageDuotone: [color('shadow', 'Shadow color', 'لون الظلال', '#1d4ed8'), color('highlight', 'Highlight color', 'لون الإضاءات', '#fef3c7')],
  imageHue: [number('degrees', 'Hue shift (degrees)', 'إزاحة درجة اللون (درجة)', '45', -180, 180, 1)],
  imageVignette: [number('strength', 'Vignette strength (%)', 'قوة التظليل (%)', '55', 0, 100, 1)],
  imagePosterize: [number('levels', 'Color levels per channel (2–16)', 'درجات اللون لكل قناة (2–16)', '5', 2, 16, 1)],
  imageSolarize: [number('threshold', 'Solarize threshold (0–255)', 'حد السولاريز (0–255)', '128', 0, 255, 1)],
  imageEdge: [number('threshold', 'Edge visibility threshold (0–255)', 'حد ظهور الحواف (0–255)', '32', 0, 255, 1)],
  imageGrain: [number('strength', 'Grain strength (%)', 'قوة التحبب (%)', '35', 0, 100, 1)],
  imageFilter: [select('filter', 'Photo filter', 'فلتر الصورة', [['noir', 'Noir', 'أبيض وأسود سينمائي'], ['warm', 'Warm', 'دافئ'], ['cool', 'Cool', 'بارد'], ['matte', 'Matte', 'مطفي'], ['vintage', 'Vintage', 'كلاسيكي']], 'warm')],
  imageGamma: [number('gamma', 'Gamma (0.1–4)', 'جاما (0.1–4)', '1.2', 0.1, 4, 0.1)],
  imageSketch: [number('threshold', 'Sketch line threshold (0–255)', 'حد خطوط الرسم (0–255)', '28', 0, 255, 1)],
  imageStitch: [number('gap', 'Gap between images (px)', 'المسافة بين الصور (بكسل)', '0', 0, 200, 1), color('background', 'Canvas background', 'خلفية اللوحة', '#ffffff')],
  imageBlur: [number('radius', 'Blur radius (px)', 'نصف قطر التمويه (بكسل)', '5', 1, 30)],
  imagePixelate: [number('block', 'Pixel block size', 'حجم كتلة البكسل', '12', 2, 80)],
  imageRadius: [number('radius', 'Corner radius (px)', 'نصف قطر الزاوية (بكسل)', '40', 0, 500)],
  imageBorder: [number('thickness', 'Border thickness (px)', 'سُمك الإطار (بكسل)', '24', 1, 500), color('color', 'Border color', 'لون الإطار', '#2563eb')],
  imageBackground: [color('color', 'Background color', 'لون الخلفية', '#ffffff')],
  imageChroma: [color('color', 'Color to make transparent', 'اللون المطلوب جعله شفافًا', '#00ff00'), number('tolerance', 'Color tolerance', 'هامش اللون', '45', 0, 180)],
  imageCollage: [select('layout', 'Layout', 'التخطيط', [['side', 'Side by side', 'جنبًا إلى جنب'], ['stack', 'Stacked', 'فوق بعضهما']]), number('gap', 'Gap (px)', 'المسافة (بكسل)', '12', 0, 200), color('background', 'Background', 'الخلفية', '#ffffff')],
  imageContact: [number('columns', 'Columns', 'الأعمدة', '3', 1, 8), number('thumbWidth', 'Thumbnail width (px)', 'عرض الصورة المصغرة (بكسل)', '240', 80, 1000)],
  imageGrid: [number('rows', 'Rows', 'الصفوف', '2', 1, 12), number('columns', 'Columns', 'الأعمدة', '2', 1, 12)],
  imagePadding: [number('padding', 'Padding (px)', 'المساحة الإضافية (بكسل)', '40', 0, 500), color('color', 'Canvas color', 'لون المساحة', '#ffffff')],
  imageTile: [number('columns', 'Tiles across', 'عدد التكرارات أفقيًا', '4', 1, 20), number('rows', 'Tiles down', 'عدد التكرارات عموديًا', '4', 1, 20), color('background', 'Background color', 'لون الخلفية', '#ffffff')],
  imageBatch: [select('format', 'Output format', 'صيغة الإخراج', [['jpg', 'JPG (white background)', 'JPG (خلفية بيضاء)'], ['png', 'PNG (preserve transparency)', 'PNG (يحافظ على الشفافية)'], ['webp', 'WebP (preserve transparency)', 'WebP (يحافظ على الشفافية)']], 'jpg'), number('quality', 'Quality (%)', 'الجودة (%)', '90', 10, 100), number('maxWidth', 'Maximum width (px)', 'أقصى عرض (بكسل)', '1600', 1, 10000), number('maxHeight', 'Maximum height (px)', 'أقصى ارتفاع (بكسل)', '1600', 1, 10000)],
  imageMeme: [text('top', 'Top caption', 'النص العلوي'), text('bottom', 'Bottom caption', 'النص السفلي'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '48', 12, 160)],
  imagePlaceholder: [number('width', 'Width (px)', 'العرض (بكسل)', '1280', 1, 4096), number('height', 'Height (px)', 'الارتفاع (بكسل)', '720', 1, 4096), select('format', 'Output format', 'صيغة الإخراج', [['png', 'PNG', 'PNG'], ['jpg', 'JPG', 'JPG'], ['webp', 'WebP', 'WebP']], 'png'), color('background', 'Background color', 'لون الخلفية', '#e2e8f0'), color('textColor', 'Caption color', 'لون التعليق', '#334155'), text('label', 'Optional caption', 'تعليق اختياري', '1280 × 720'), number('fontSize', 'Caption font size (px)', 'حجم خط التعليق (بكسل)', '48', 8, 256)],
  videoTime: [number('time', 'Frame time (seconds)', 'وقت الإطار (ثوانٍ)', '0', 0, 86400, 0.1)],
  videoContact: [number('frames', 'Number of preview frames', 'عدد إطارات المعاينة', '6', 2, 20)],
  videoTrim: [number('start', 'Start time (seconds)', 'وقت البداية (ثوانٍ)', '0', 0, 86400, 0.1), number('end', 'End time (seconds)', 'وقت النهاية (ثوانٍ)', '5', 0.1, 86400, 0.1)],
  videoCrop: [number('x', 'Left crop (%)', 'قص من اليسار (%)', '10', 0, 90), number('y', 'Top crop (%)', 'قص من الأعلى (%)', '10', 0, 90), number('width', 'Crop width (%)', 'عرض القص (%)', '80', 10, 100), number('height', 'Crop height (%)', 'ارتفاع القص (%)', '80', 10, 100)],
  videoPanZoom: [number('startZoom', 'Start zoom (%)', 'تكبير البداية (%)', '100', 100, 400, 1), number('startX', 'Start horizontal crop position (%)', 'موضع القص الأفقي عند البداية (%)', '50', 0, 100, 1), number('startY', 'Start vertical crop position (%)', 'موضع القص الرأسي عند البداية (%)', '50', 0, 100, 1), number('endZoom', 'End zoom (%)', 'تكبير النهاية (%)', '150', 100, 400, 1), number('endX', 'End horizontal crop position (%)', 'موضع القص الأفقي عند النهاية (%)', '50', 0, 100, 1), number('endY', 'End vertical crop position (%)', 'موضع القص الرأسي عند النهاية (%)', '50', 0, 100, 1)],
  videoEffect: [number('amount', 'Effect amount', 'قوة التأثير', '1.25', 0, 3, 0.1)],
  videoSpeed: [select('speed', 'Playback speed', 'سرعة التشغيل', [['0.5', '0.5× slower', '0.5× أبطأ'], ['0.75', '0.75×', '0.75×'], ['1.25', '1.25×', '1.25×'], ['1.5', '1.5× faster', '1.5× أسرع'], ['2', '2× faster', '2× أسرع']], '1.5')],
  videoResizeCustom: [number('width', 'Output width (px)', 'عرض الإخراج (بكسل)', '640', 16, 3840), number('height', 'Output height (px)', 'ارتفاع الإخراج (بكسل)', '360', 16, 3840), select('fit', 'Fit inside frame', 'ملاءمة الإطار', [['contain', 'Contain with black bars', 'احتواء مع أشرطة سوداء'], ['stretch', 'Stretch to fill', 'تمديد لملء الإطار']], 'contain')],
  videoTransform: [number('degrees', 'Rotation (0–359°)', 'التدوير (0–359°)', '90', 0, 359), select('flip', 'Flip direction', 'اتجاه القلب', [['none', 'No flip', 'بدون قلب'], ['horizontal', 'Horizontal', 'أفقي'], ['vertical', 'Vertical', 'عمودي'], ['both', 'Both directions', 'الاتجاهان']], 'none')],
  videoVolume: [number('percent', 'Audio volume (%)', 'مستوى الصوت (%)', '100', 0, 200, 5)],
  videoConvert: [select('format', 'Output format', 'صيغة الإخراج', [['webm', 'WebM', 'WebM'], ['mp4', 'MP4 (if supported)', 'MP4 (إذا كان مدعومًا)']], 'webm')],
  videoWatermark: [text('text', 'Watermark text', 'نص العلامة المائية', 'BMO Tools'), select('position', 'Placement', 'الموضع', positionOptions, 'bottom-right'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '28', 10, 120)],
  videoImageWatermark: [select('position', 'Position', 'الموضع', positionOptions, 'bottom-right'), number('widthPct', 'Logo width (% of frame)', 'عرض الشعار (% من الإطار)', '20', 5, 80, 1), number('opacity', 'Opacity (%)', 'الشفافية (%)', '70', 0, 100, 1)],
  videoQuality: [select('quality', 'Output quality', 'جودة الإخراج', [['low', 'Smaller file', 'ملف أصغر'], ['medium', 'Balanced', 'متوازنة']], 'low')],
  videoSplit: [number('splitAt', 'Split time (seconds)', 'وقت التقسيم (ثوانٍ)', '5', 0.1, 86400, 0.1)],
  subtitleShift: [number('shiftMs', 'Time shift (milliseconds)', 'إزاحة التوقيت (مللي ثانية)', '0', -600000, 600000, 100), select('fpsRatio', 'Frame-rate resync', 'مزامنة معدل الإطارات', [['none', 'No FPS change', 'بدون تغيير'], ['23.976-to-25', '23.976 → 25 fps', 'من 23.976 إلى 25 إطارًا/ث'], ['25-to-23.976', '25 → 23.976 fps', 'من 25 إلى 23.976 إطارًا/ث'], ['24-to-25', '24 → 25 fps', 'من 24 إلى 25 إطارًا/ث'], ['25-to-24', '25 → 24 fps', 'من 25 إلى 24 إطارًا/ث'], ['30-to-25', '30 → 25 fps', 'من 30 إلى 25 إطارًا/ث'], ['25-to-30', '25 → 30 fps', 'من 25 إلى 30 إطارًا/ث'], ['24-to-30', '24 → 30 fps', 'من 24 إلى 30 إطارًا/ث'], ['30-to-24', '30 → 24 fps', 'من 30 إلى 24 إطارًا/ث']], 'none'), select('repairOverlaps', 'Repair overlapping cues', 'إصلاح تداخل التوقيت', [['no', 'Keep overlaps', 'الإبقاء على التداخل'], ['yes', 'Move cues to remove overlaps', 'تحريك المقاطع لإزالة التداخل']], 'no'), select('stripSdh', 'Remove standalone SDH captions', 'إزالة أوصاف SDH المنفصلة', [['no', 'Keep all caption lines', 'الإبقاء على كل السطور'], ['yes', 'Remove bracketed sound captions', 'إزالة أوصاف الأصوات بين أقواس']], 'no'), number('cpsThreshold', 'CPS warning threshold (0 = off)', 'حد تنبيه الأحرف/ثانية (0 = إيقاف)', '20', 0, 100, 1)],
  pdfMaxPages: [number('maxPages', 'Maximum pages to scan', 'الحد الأقصى للصفحات', '50', 1, 100), number('rowTolerance', 'Row grouping tolerance (PDF points)', 'هامش تجميع الصفوف (نقاط PDF)', '3.5', 0.5, 20, 0.5), number('columnTolerance', 'Column grouping tolerance (PDF points)', 'هامش تجميع الأعمدة (نقاط PDF)', '14', 2, 50, 1), select('outputMode', 'Output layout', 'تخطيط الإخراج', [['single', 'One table / جدول واحد', 'جدول واحد'], ['per-page', 'Separate page outputs / مخرجات لكل صفحة', 'مخرجات منفصلة لكل صفحة']], 'single')],
  pdfPptx: [number('maxPages', 'Maximum pages', 'الحد الأقصى للصفحات', '50', 1, 50), number('scale', 'Render scale', 'دقة العرض', '1.5', 0.5, 2.5, 0.1)],
  jpegQuality: [number('quality', 'JPEG quality (0.1–1)', 'جودة JPEG (من 0.1 إلى 1)', '0.92', 0.1, 1, 0.01)],
  heicPdf: [number('dpi', 'PDF resolution (DPI)', 'دقة PDF (DPI)', '300', 72, 600, 1)],
  videoGif: [number('start', 'Start time (seconds)', 'وقت البداية (ثوانٍ)', '0', 0, 86400, 0.1), number('end', 'End time (blank = clip end)', 'وقت النهاية (اتركه فارغًا لنهاية المقطع)', '', 0, 86400, 0.1), number('fps', 'Frames per second', 'إطار في الثانية', '10', 1, 15, 1), number('resolution', 'Maximum width (px)', 'أقصى عرض (بكسل)', '480', 16, 640, 1)],
  videoFrames: [number('intervalSeconds', 'Frame interval (seconds)', 'الفاصل بين الإطارات (ثوانٍ)', '1', 0.1, 3600, 0.1), number('maxFrames', 'Maximum frames', 'الحد الأقصى للإطارات', '30', 1, 120)],
  videoSceneCuts: [number('intervalSeconds', 'Sampling interval (seconds)', 'فاصل أخذ العينات (ثوانٍ)', '0.5', 0.1, 60, 0.1), number('threshold', 'Change threshold (0.02–1)', 'عتبة التغيّر (0.02–1)', '0.22', 0.02, 1, 0.01)],
  audioFade: [number('fadeIn', 'Fade-in duration (seconds)', 'مدة التلاشي التدريجي للصوت عند البداية (ثوانٍ)', '0.5', 0, 60, 0.1), number('fadeOut', 'Fade-out duration (seconds)', 'مدة التلاشي التدريجي للصوت عند النهاية (ثوانٍ)', '0.5', 0, 60, 0.1)],
  imageWatermarkBatch: [area('text', 'Watermark text', 'نص العلامة المائية', '©'), select('position', 'Placement', 'الموضع', [['top-left', 'Top left', 'أعلى اليسار'], ['top-center', 'Top center', 'أعلى الوسط'], ['top-right', 'Top right', 'أعلى اليمين'], ['middle-left', 'Middle left', 'منتصف اليسار'], ['center', 'Center', 'الوسط'], ['middle-right', 'Middle right', 'منتصف اليمين'], ['bottom-left', 'Bottom left', 'أسفل اليسار'], ['bottom-center', 'Bottom center', 'أسفل الوسط'], ['bottom-right', 'Bottom right', 'أسفل اليمين']], 'bottom-right'), number('opacity', 'Opacity (%)', 'الشفافية (%)', '70', 0, 100, 1), number('relativeSize', 'Text size (% of shorter side)', 'حجم النص (% من أقصر ضلع)', '6', 1, 25, 1), color('color', 'Text color', 'لون النص', '#ffffff')],
  audioTrim: [number('start', 'Start time (seconds)', 'وقت البداية (ثوانٍ)', '0', 0, 3600, 0.1), number('end', 'End time (blank = audio end)', 'وقت النهاية (اتركه فارغًا لنهاية الصوت)', '', 0, 3600, 0.1)],
  audioCompressor: [number('threshold', 'Threshold (dB)', 'العتبة (ديسيبل)', '-24', -100, 0, 1), number('knee', 'Knee (dB)', 'الانحناء (ديسيبل)', '30', 0, 40, 1), number('ratio', 'Compression ratio', 'نسبة الضغط', '12', 1, 20, 0.5), number('attack', 'Attack (seconds)', 'زمن الاستجابة (ثوانٍ)', '0.003', 0, 1, 0.001), number('release', 'Release (seconds)', 'زمن التحرير (ثوانٍ)', '0.25', 0, 1, 0.01)],
  audioFilter: [number('lowCut', 'Low-cut frequency (Hz)', 'تردد القطع المنخفض (هرتز)', '80', 0, 96000, 1), number('highCut', 'High-cut frequency (Hz; blank = automatic)', 'تردد القطع المرتفع (هرتز؛ فارغ = تلقائي)', '', 0, 96000, 1)],
  audioPeakNormalize: [number('targetDbFs', 'Target peak (dBFS)', 'ذروة الإشارة المستهدفة (dBFS)', '-1', -60, -0.1, 0.1)],
  imageTrimTransparent: [number('alphaThreshold', 'Minimum alpha to keep (0–254)', 'أدنى شفافية للاحتفاظ بالبكسل (0–254)', '0', 0, 254, 1)],
  imageColorReplace: [color('targetColor', 'Color to replace', 'اللون المطلوب استبداله', '#00ff00'), color('replacementColor', 'Replacement color', 'اللون البديل', '#ffffff'), number('tolerance', 'RGB distance tolerance (0–442)', 'هامش مسافة RGB (0–442)', '35', 0, 442, 1)],
  audioSilenceReport: [number('thresholdDbFs', 'Quiet threshold (dBFS)', 'حد الهدوء (dBFS)', '-40', -100, 0, 1), number('minimumDurationSeconds', 'Minimum quiet duration (seconds)', 'أقل مدة للمقطع الهادئ (ثوانٍ)', '0.3', 0.1, 3600, 0.1)],
  byteSize: [number('value', 'Value', 'القيمة', '1', 0, 1e15, 0.01), select('unit', 'Input unit', 'وحدة الإدخال', [['B', 'Bytes (B)', 'بايت (B)'], ['KB', 'Kilobytes (KB, decimal)', 'كيلوبايت (KB، عشري)'], ['MB', 'Megabytes (MB, decimal)', 'ميجابايت (MB، عشري)'], ['GB', 'Gigabytes (GB, decimal)', 'جيجابايت (GB، عشري)'], ['TB', 'Terabytes (TB, decimal)', 'تيرابايت (TB، عشري)'], ['KiB', 'Kibibytes (KiB, binary)', 'كيبيبايت (KiB، ثنائي)'], ['MiB', 'Mebibytes (MiB, binary)', 'ميبيبايت (MiB، ثنائي)'], ['GiB', 'Gibibytes (GiB, binary)', 'جيبيبايت (GiB، ثنائي)'], ['TiB', 'Tebibytes (TiB, binary)', 'تيبيبايت (TiB، ثنائي)']], 'B')],
  textDiff: [area('leftText', 'Original text', 'النص الأصلي'), area('rightText', 'Updated text', 'النص المعدل')],
  ipv4Subnet: [text('cidr', 'IPv4 address / CIDR prefix', 'عنوان IPv4 وبادئة CIDR', '192.168.1.10/24', P('Example: 192.168.1.10/24', 'مثال: 192.168.1.10/24'))],
  cssClamp: [text('property', 'CSS property', 'خاصية CSS', 'font-size'), number('minRem', 'Minimum size (rem)', 'أقل حجم (rem)', '1', 0, 1000, 0.1), number('maxRem', 'Maximum size (rem)', 'أكبر حجم (rem)', '2', 0, 1000, 0.1), number('minViewportPx', 'Minimum viewport width (px)', 'أقل عرض للشاشة (بكسل)', '320', 1, 100000), number('maxViewportPx', 'Maximum viewport width (px)', 'أكبر عرض للشاشة (بكسل)', '1440', 2, 100000)],
  urlParser: [text('url', 'HTTP or HTTPS URL', 'رابط HTTP أو HTTPS', 'https://example.com/path?source=demo#section', P('https://example.com/path?name=value', 'https://example.com/path?name=value'))],
  utmBuilder: [text('url', 'Destination URL', 'رابط الوجهة', 'https://example.com/'), text('source', 'Campaign source (required)', 'مصدر الحملة (مطلوب)', 'newsletter'), text('medium', 'Campaign medium (required)', 'وسيط الحملة (مطلوب)', 'email'), text('campaign', 'Campaign name (required)', 'اسم الحملة (مطلوب)', 'spring-sale'), text('content', 'Content label (optional)', 'وسم المحتوى (اختياري)'), text('term', 'Term / keyword (optional)', 'مصطلح أو كلمة مفتاحية (اختياري)')],
  contrast: [color('textColor', 'Text color', 'لون النص', '#1f2937'), color('backgroundColor', 'Background color', 'لون الخلفية', '#ffffff')],
  breakEven: [number('fixedCosts', 'Fixed costs', 'التكاليف الثابتة', '10000', 0, 1e15, 0.01), number('pricePerUnit', 'Sale price per unit', 'سعر بيع الوحدة', '100', 0, 1e15, 0.01), number('variableCostPerUnit', 'Variable cost per unit', 'التكلفة المتغيرة للوحدة', '60', 0, 1e15, 0.01), number('targetUnits', 'Target units sold', 'عدد الوحدات المستهدف بيعها', '250', 0, 1e12, 1)],
  cagr: [number('beginningValue', 'Beginning value', 'القيمة في البداية', '10000', 0, 1e15, 0.01), number('endingValue', 'Ending value', 'القيمة في النهاية', '18000', 0, 1e15, 0.01), number('years', 'Period (years)', 'الفترة (سنوات)', '5', 0, 1000, 0.1)],
  electricityCost: [number('watts', 'Power per device (watts)', 'قدرة الجهاز (واط)', '1500', 0, 1000000, 1), number('hoursPerDay', 'Hours used per day', 'ساعات التشغيل يوميًا', '4', 0, 24, 0.1), number('days', 'Days in period', 'عدد أيام الفترة', '30', 0, 366, 1), number('ratePerKwh', 'Electricity price per kWh', 'سعر الكيلوواط ساعة', '0.5', 0, 1000000, 0.01), number('quantity', 'Number of devices', 'عدد الأجهزة', '1', 0, 100000, 1)],
  freelanceRate: [number('annualIncome', 'Target annual take-home income', 'صافي الدخل السنوي المستهدف', '60000', 0, 1e15, 100), number('annualExpenses', 'Annual business expenses', 'مصروفات العمل السنوية', '12000', 0, 1e15, 100), number('taxReservePercent', 'Tax reserve estimate (%)', 'تقدير احتياطي الضرائب (%)', '20', 0, 99.9, 0.1), number('billableHoursPerWeek', 'Billable hours per week', 'ساعات العمل المدفوعة أسبوعيًا', '20', 0, 168, 0.5), number('workWeeks', 'Working weeks per year', 'أسابيع العمل سنويًا', '48', 0, 52, 1)],
  isoWeek: [text('date', 'Date (YYYY-MM-DD)', 'التاريخ (YYYY-MM-DD)', '2025-01-01', P('YYYY-MM-DD', 'YYYY-MM-DD'))],
  weightedAverage: [area('items', 'Value, weight pairs (one per line)', 'أزواج القيمة والوزن (كل زوج في سطر)', '10,1\n20,3', P('10,1\n20,3', '10,1\n20,3'))],
  audioGain: [number('gainDb', 'Gain adjustment (dB)', 'تعديل مستوى الصوت (dB)', '0', -40, 20, 0.5)],
  audioSpeedChange: [number('speed', 'Playback speed multiplier (0.5–2×)', 'معامل سرعة التشغيل (0.5–2×)', '1.25', 0.5, 2, 0.05)],
  audioSilenceRemove: [number('thresholdDbFs', 'Quiet threshold (dBFS)', 'حد الهدوء (dBFS)', '-40', -100, 0, 1), number('minimumDurationSeconds', 'Minimum quiet duration (seconds)', 'أقل مدة للصمت (ثوانٍ)', '0.5', 0.1, 10, 0.1)],
  ocrLanguage: [select('language', 'OCR languages', 'لغات OCR', [['ara+eng', 'Arabic + English', 'العربية والإنجليزية'], ['ara', 'Arabic', 'العربية'], ['eng', 'English', 'الإنجليزية']], 'ara+eng')],
  modelFormat: [select('format', 'Output format', 'صيغة الإخراج', [['glb', 'GLB', 'GLB'], ['obj', 'OBJ', 'OBJ'], ['stl', 'STL', 'STL']], 'glb')],
  currencyPair: [number('amount', 'Amount', 'المبلغ', '100', 0, 1e15, 0.01), text('from', 'From currency (ISO code)', 'العملة الأصلية (رمز ISO)', 'USD'), text('to', 'To currency (ISO code)', 'العملة المطلوبة (رمز ISO)', 'EUR')],
  jsonXml: [area('text', 'JSON input', 'نص JSON', '{\n  "message": "Hello"\n}'), text('root', 'XML root element', 'عنصر جذر XML', 'root')],
  qrGenerator: [
    area('text', 'Text or URL for the QR code', 'النص أو الرابط داخل رمز QR', '', P('Paste text or a URL', 'الصق نصًا أو رابطًا')),
    select('style', 'QR shape style', 'شكل وحدات QR', [['square', 'Classic squares', 'مربعات كلاسيكية'], ['rounded', 'Rounded squares', 'مربعات مستديرة'], ['dots', 'Dots', 'نقاط دائرية']], 'square'),
    color('foregroundColor', 'QR color', 'لون رمز QR', '#111827'),
    color('backgroundColor', 'Background color', 'لون الخلفية', '#ffffff'),
  ],
  barcodeGenerator: [text('text', 'Printable ASCII value', 'قيمة ASCII قابلة للطباعة', 'ABC123')],
  invoiceGenerator: [text('from', 'From / business name', 'من / اسم النشاط'), text('to', 'Bill to', 'الفاتورة إلى'), text('invoiceNumber', 'Invoice number', 'رقم الفاتورة'), text('date', 'Invoice date (YYYY-MM-DD)', 'تاريخ الفاتورة (YYYY-MM-DD)'), text('currency', 'Currency symbol or code', 'رمز العملة أو اسمها', '$'), number('tax', 'Tax rate (%)', 'نسبة الضريبة (%)', '0', 0, 100, 0.1), area('items', 'Line items as JSON', 'بنود الفاتورة بصيغة JSON', '[{"description":"Service","quantity":1,"price":100}]', P('[{"description":"Service","quantity":1,"price":100}]', '[{"description":"خدمة","quantity":1,"price":100}]')), area('notes', 'Notes', 'ملاحظات')],
  resumeGenerator: [text('name', 'Full name', 'الاسم الكامل'), text('title', 'Professional title', 'المسمى المهني'), text('email', 'Email', 'البريد الإلكتروني'), text('phone', 'Phone', 'الهاتف'), text('location', 'Location', 'الموقع'), area('summary', 'Summary', 'نبذة مختصرة'), area('experience', 'Experience (one item per line)', 'الخبرة (كل عنصر في سطر)'), area('education', 'Education (one item per line)', 'التعليم (كل عنصر في سطر)'), area('skills', 'Skills (one item per line)', 'المهارات (كل عنصر في سطر)')],
};

const documentThemeOptions: Array<[string, string, string]> = [
  ['ocean', 'Ocean blue', 'أزرق محيطي'],
  ['forest', 'Forest green', 'أخضر غابي'],
  ['rose', 'Rose', 'وردي'],
];
const documentThemeField = (en: string, ar: string) => select('theme', en, ar, documentThemeOptions, 'ocean');
formProfiles.invoiceGenerator = [...formProfiles.invoiceGenerator, documentThemeField('Invoice style', 'نمط الفاتورة')];
formProfiles.resumeGenerator = [...formProfiles.resumeGenerator, documentThemeField('Resume style', 'نمط السيرة الذاتية')];

const groupIcons: Record<string, LucideIcon> = {
  documents: FileText,
  spreadsheets: Table2,
  'image-editing': Image,
  'video-editing': Video,
  'audio-editing': AudioLines,
  ocr: FileText,
  'cad-3d': Film,
  'currency-tools': SlidersHorizontal,
  'developer-tools': AlignLeft,
  generators: Grid2X2,
  'useful-tools': Wrench,
};
const toolIcons: Record<string, LucideIcon> = {
  bytesConverter: FileText, textDiff: AlignLeft, subnetCalculator: Grid2X2, cssClamp: SlidersHorizontal,
  urlParser: Info, utmBuilder: FileText, contrastChecker: Palette, browserInfo: Info,
  breakEven: SlidersHorizontal, cagr: SlidersHorizontal, electricityCost: SlidersHorizontal,
  freelanceRate: FileText, weekNumber: FileText, weightedAverage: Table2,
  audioInfoStatistics: AudioLines, audioWaveform: AudioLines, audioVolumeAdjust: AudioLines,
  audioMerge: AudioLines, audioReverse: AudioLines, audioSpeedChange: AudioLines, audioSilenceRemove: AudioLines,
  fileInspector: Info, imageColorHistogram: Palette, audioFade: AudioLines, videoPanZoom: Video,
  docxTablesToCsv: Table2, docxTablesToJson: Table2, imageTrimTransparent: Crop, imageAlphaMask: Palette,
  imageColorReplace: Palette, audioToMono: AudioLines, audioSplitStereo: AudioLines, audioSilenceReport: AudioLines,
  pdfMerge: FileText, pdfToText: AlignLeft, pdfRenderPng: FileImage, pdfRenderJpg: FileImage, pdfRenderWebp: FileImage, pdfImagesToPdf: FileImage, pdfExtractImages: FileImage, pdfExtractAttachments: FileText, imageWebpOptimizer: FileImage, imageDimensions: Info, pdfSplit: Scissors,
  pdfExtract: Scissors, pdfDelete: Scissors, pdfReorder: ListOrdered, pdfDuplicate: Copy, pdfReverse: ListOrdered, pdfExtractOdd: Scissors, pdfExtractEven: Scissors, pdfRotate: RotateCw, pdfPageNumbers: TextCursorInput, pdfBates: ListOrdered,
  pdfInterleaveScans: Columns2, pdfNUp: Grid2X2, pdfSign: FileSignature, pdfBooklet: BookOpen, pdfToLongImage: FileImage,
  pdfWatermark: Stamp, pdfImageWatermark: FileImage, pdfHeaderFooter: BookOpen, pdfBlankPages: FileText, pdfCrop: Crop,
  pdfWordCounter: AlignLeft, pdfTextSearch: AlignLeft,
  pdfEditMetadata: SlidersHorizontal, pdfCleanMetadata: ShieldCheck, pdfFillForm: CheckCircle2,
  pdfFlattenForm: CheckCircle2, pdfPageReport: Info, pdfCompare: AlignLeft, pdfResave: FileText,
  pdfRasterCompress: FileImage, pdfTargetSizeCompress: FileImage, pdfProtect: ShieldCheck, pdfUnlock: KeyRound, docxToText: AlignLeft, docxToHtml: FileText,
  docxToMarkdown: FileText, docxToPdf: FileText, docxToJson: FileText, docxWordCount: AlignLeft, pdfToDocx: FileText, textToDocx: FileText,
  markdownToDocx: FileText, htmlToDocx: FileText, textToPdf: FileText, markdownToPdf: FileText, htmlToPdf: FileText, csvToDocxTable: Table2,
  xlsxToCsv: Table2, xlsxToJson: Table2, xlsxToHtml: Table2, xlsxToMarkdown: Table2,
  xlsxToTsv: Table2, xlsxToJsonl: Table2, xlsxToSql: Table2, xlsxAllSheetsToCsv: Columns2, xlsxDeduplicateRows: Copy, xlsxCleanRows: Scissors, xlsxMergeSheets: Columns2,
  xlsxSplitSheets: Scissors, xlsxToPdf: FileText, csvToXlsx: Table2, jsonToXlsx: Table2,
  tsvToXlsx: Table2, csvToJsonFile: Table2, csvMerge: Columns2, csvSplit: Scissors,
  csvToJsonl: Table2, jsonToCsv: Table2, jsonlToCsv: Table2, csvToSql: Table2, csvTranspose: RotateCw,
  csvToHtml: FileText, delimitedToMarkdown: FileText, markdownTableToCsv: Table2, markdownTableToTsv: Table2,
  csvToXml: FileText, xmlToCsv: Table2, csvClean: WandSparkles,
  csvFilterSort: SlidersHorizontal, imageToPng: FileImage, imageToJpg: FileImage, imageToWebp: FileImage, jpgToPng: FileImage, pngToJpg: FileImage, jpgToWebp: FileImage, pngToWebp: FileImage, webpToJpg: FileImage, webpToPng: FileImage, avifToJpg: FileImage, avifToPng: FileImage, bmpToPng: FileImage, gifToPng: FileImage, imageToIco: FileImage, imageCrop: Crop, imageRotate: RotateCw, imageBatchRotate: RotateCw, imageFlip: FlipHorizontal, imageBatchFlip: FlipHorizontal,
  imageBatchRotateFree: RotateCw, imageBatchFilter: Palette, imageBatchPadding: Maximize2, imageBatchRounded: Crop, imageBatchFillBackground: Palette,
  imageBatchBrightness: SlidersHorizontal, imageBatchContrast: SlidersHorizontal, imageBatchSaturation: Palette, imageBatchHue: Palette,
  imageBatchBlur: Brush, imageBatchPixelate: Grid2X2, imageBatchTrimTransparent: Crop, imageBatchRemoveMetadata: ShieldCheck, imageBatchAlphaMask: Palette,
  imageBatchColorReplace: Palette, imageBatchChromaKey: WandSparkles, imageBatchSharpen: Brush, imageBatchThreshold: SlidersHorizontal,
  imageBatchDuotone: Palette, imageBatchPosterize: SlidersHorizontal, imageBatchGamma: SlidersHorizontal,
  imageBatchSolarize: Sun, imageBatchEmboss: Grid2X2, imageBatchEdge: Maximize2, imageBatchGrain: Film,
  imageBatchPhotoFilter: WandSparkles, imageBatchSketch: Brush, imageBatchVignette: Palette,
  imageWatermark: Stamp, imageBatchWatermark: Stamp, imageText: TextCursorInput, imageCaptionBar: TextCursorInput, imageCircleCrop: Crop, imageBatchCrop: Crop, imageCompare: Columns2, imagePalette: Palette, imageRedact: Brush, imageGrayscale: Palette, imageSepia: Palette,
  imageInvert: Palette, imageBrightness: SlidersHorizontal, imageContrast: SlidersHorizontal, imageThreshold: SlidersHorizontal,
  imageDuotone: Palette, imageHue: Palette, imageVignette: Palette,
  imagePosterize: SlidersHorizontal, imageSolarize: Sun, imageEmboss: Grid2X2, imageEdge: Brush, imageGrain: Film, imageFilter: WandSparkles,
  imageGamma: SlidersHorizontal, imageSketch: Brush, imageStitchVertical: Columns2, imageStitchHorizontal: Columns2, imageRemoveMetadata: ShieldCheck,
  imageSaturation: Palette, imageBlur: Brush, imageSharpen: Brush, imagePixelate: Grid2X2,
  imageRounded: Crop, imageBorder: FileImage, imageBackground: Palette, imageChromaKey: WandSparkles,
  imageCollage: Columns2, imageContact: Grid2X2, imageDuplicates: Copy, imageGridSplit: Scissors, imagePadding: Maximize2,
  imageTile: Grid2X2, imageBatchResize: Maximize2, imageMeme: TextCursorInput, imagePlaceholder: FileImage, imageMetadataViewer: Info, imagePassportGrid: Grid2X2, imageAscii: FileText, imageSpriteSheet: Grid2X2, imageSocialPack: FileImage, imageToBase64: FileText, imageHalftone: Grid2X2, imageUpscale: WandSparkles,
  imagesToGif: Film, webcamRecorder: Video, screenRecorder: MonitorUp, videoMetadata: Info, videoThumbnail: Play, videoExtractFrames: Film, videoContact: Film, videoSceneCuts: Film, subtitleShiftResync: FileText, videoTrim: Scissors,
  videoMute: VolumeX, videoAudio: AudioLines, videoCrop: Crop, video720: Maximize2,
  video480: Maximize2, videoRotate: RotateCw, videoFlip: FlipHorizontal, videoGrayscale: Palette,
  videoSepia: Palette, videoBlur: Brush, videoBrightness: SlidersHorizontal,
  videoContrast: SlidersHorizontal, videoSaturation: Palette, videoSpeed: Play,
  videoWatermark: Stamp, videoImageWatermark: FileImage, videoPortrait: Video, videoSquare: Video, videoConvert: Film,
  videoCompress: SlidersHorizontal, videoMerge: Columns2, videoSplit: Scissors, videoResizeCustom: Maximize2, videoTransform: RotateCw, videoVolume: AudioLines,
  pdfToExcel: Table2, bankStatementToCsv: Table2, pdfToPptx: FileText,
  heicToJpg: FileImage, heicToPdf: FileImage, videoToGif: Film,
  mp3ToWav: AudioLines, m4aToMp3: AudioLines, videoToMp3: AudioLines,
  audioCutter: Scissors, audioCompressor: SlidersHorizontal, audioNoiseFilter: AudioLines, voiceRecorder: AudioLines,
  ocrLocal: TextCursorInput, dxfToSvg: Crop, modelConvert: Film, currencyConverter: SlidersHorizontal,
  jsonToXml: FileText, htmlFormatter: AlignLeft, cssMinifier: SlidersHorizontal,
  htmlToMarkdown: FileText, htmlToText: FileText, markdownToHtml: FileText, pdfToMarkdown: FileText, rtfToDocx: FileText, rtfToHtml: FileText, rtfToText: FileText, txtToHtml: FileText,
  sqlFormatter: Table2, qrGenerator: Grid2X2, barcodeGenerator: Grid2X2,
  invoiceGenerator: FileText, resumeGenerator: FileText, speechToText: AudioLines, epubToText: FileText, textToEpub: BookOpen, audioPeakNormalize: AudioLines,
};

const raw = manifest as {
  groups: SecondToolGroup[];
  tools: Array<Omit<SecondTool, 'fields' | 'icon' | 'category' | 'titleKey' | 'descKey' | 'searchTerms'>>;
};
export const secondToolGroups = raw.groups;
export const secondTools: SecondTool[] = raw.tools.map((item) => ({
  ...item,
  fields: formProfiles[item.form] ?? [],
  icon: toolIcons[item.op] ?? groupIcons[item.group] ?? Grid2X2,
  category: item.group,
  titleKey: `second.${item.id}.title`,
  descKey: `second.${item.id}.desc`,
  searchTerms: [item.title.en, item.title.ar, item.description.en, item.description.ar, item.group],
}));
export const secondToolById = Object.fromEntries(secondTools.map((item) => [item.id, item])) as Record<string, SecondTool>;
export const secondToolGroupBySlug = Object.fromEntries(secondToolGroups.map((item) => [item.slug, item])) as Record<string, SecondToolGroup>;
export const secondToolIds = new Set(secondTools.map((item) => item.id));
export const secondToolItems: ToolItem[] = secondTools.map(({ id, titleKey, descKey, icon, category, searchTerms }) => ({ id, titleKey, descKey, icon, color: category === 'documents' ? 'rose' : category === 'spreadsheets' ? 'teal' : category === 'image-editing' ? 'pink' : 'violet', category, searchTerms }));
