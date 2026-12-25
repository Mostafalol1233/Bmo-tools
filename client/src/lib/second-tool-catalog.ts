import {
  AlignLeft, AudioLines, BookOpen, Brush, CheckCircle2, Columns2, Copy, Crop, FileImage, KeyRound,
  FileText, Film, FlipHorizontal, Grid2X2, Image, Info, ListOrdered, Maximize2,
  Palette, Play, RotateCw, Scissors, ShieldCheck, SlidersHorizontal, Sparkles,
  Stamp, Table2, TextCursorInput, Video, VolumeX, WandSparkles, type LucideIcon,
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
  renderPages: [text('pages', 'Pages to render', 'الصفحات المطلوب تحويلها', 'all', P('e.g. 1-3,5 or all', 'مثال: 1-3،5 أو all')), select('scale', 'Render scale', 'دقة العرض', [['1', 'Standard (1×)', 'قياسية (1×)'], ['1.5', 'High (1.5×)', 'مرتفعة (1.5×)'], ['2', 'Very high (2×)', 'عالية جدًا (2×)']], '1.5')],
  splitPages: [area('groups', 'Page groups (separate with semicolons)', 'مجموعات الصفحات (افصل بينها بفاصلة منقوطة)', '', P('1-3; 4-7; 8-end', '1-3؛ 4-7؛ 8-end'))],
  pageList: [text('pages', 'Page numbers', 'أرقام الصفحات', '1', P('e.g. 1,3-5', 'مثال: 1،3-5'))],
  pageOrder: [text('order', 'New page order', 'ترتيب الصفحات الجديد', '1,2,3', P('List every page once, e.g. 3,1,2', 'اكتب كل صفحة مرة، مثال: 3،1،2'))],
  duplicatePages: [number('copies', 'Copies of each page', 'عدد نسخ كل صفحة', '2', 2, 100)],
  pageNumbers: [number('start', 'Starting number', 'رقم البداية', '1', 1, 999999), number('fontSize', 'Font size', 'حجم الخط', '12', 6, 36), select('position', 'Position', 'الموضع', positionOptions, 'bottom-right')],
  batesNumbering: [text('prefix', 'Bates prefix', 'بادئة Bates', 'BMO-'), number('start', 'Starting number', 'رقم البداية', '1', 1, 999999999), number('digits', 'Minimum digits', 'عدد الخانات الأدنى', '6', 1, 20), text('format', 'Format ({prefix}, {number})', 'التنسيق ({prefix}، {number})', '{prefix}{number}'), number('fontSize', 'Font size', 'حجم الخط', '10', 6, 36), select('position', 'Position', 'الموضع', positionOptions, 'bottom-right')],
  watermark: [text('watermark', 'Watermark text', 'نص العلامة المائية', 'DRAFT'), number('opacity', 'Opacity (%)', 'الشفافية (%)', '22', 5, 60), number('fontSize', 'Font size', 'حجم الخط', '48', 12, 100)],
  headerFooter: [text('header', 'Header text (optional)', 'نص الترويسة (اختياري)'), text('footer', 'Footer text (optional)', 'نص التذييل (اختياري)'), select('numberPages', 'Add page number to footer', 'إضافة رقم الصفحة إلى التذييل', [['no', 'No', 'لا'], ['yes', 'Yes', 'نعم']], 'no')],
  blankPages: [number('beforePage', 'Insert before page number', 'أدرج قبل رقم الصفحة', '1', 1, 100000), number('count', 'Blank pages to insert', 'عدد الصفحات الفارغة', '1', 1, 20)],
  pdfMargins: [number('margin', 'Crop margin (PDF points)', 'مقدار القص (نقاط PDF)', '24', 0, 300)],
  pdfMetadata: [text('title', 'Title', 'العنوان'), text('author', 'Author', 'المؤلف'), text('subject', 'Subject', 'الموضوع'), text('keywords', 'Keywords (comma-separated)', 'كلمات مفتاحية (مفصولة بفواصل)')],
  pdfFormValues: [area('values', 'Field values as JSON', 'قيم الحقول بصيغة JSON', '{}', P('{"field-name":"value"}', '{"اسم-الحقل":"القيمة"}'))],
  pdfQuality: [select('scale', 'Render scale', 'دقة العرض', [['0.7', 'Low (smaller)', 'منخفضة (أصغر)'], ['1', 'Balanced', 'متوازنة'], ['1.4', 'High (larger)', 'مرتفعة (أكبر)']], '0.7'), number('quality', 'JPEG quality (%)', 'جودة JPEG (%)', '72', 25, 95)],
  pdfProtect: [password('password', 'New PDF password', 'كلمة مرور PDF الجديدة', 'new-password'), password('confirmPassword', 'Confirm password', 'تأكيد كلمة المرور', 'new-password')],
  pdfUnlock: [password('password', 'Current PDF password', 'كلمة مرور PDF الحالية', 'current-password')],
  textInput: [area('text', 'Text to convert', 'النص المطلوب تحويله', '', P('Paste or type your content here…', 'الصق المحتوى أو اكتبه هنا…'))],
  sheetName: [text('sheet', 'Worksheet name (blank = first sheet)', 'اسم الورقة (اتركه فارغًا لاختيار الأولى)')],
  splitRows: [number('rowsPerFile', 'Rows per output file', 'عدد الصفوف في كل ملف', '500', 1, 100000)],
  csvFilter: [text('filterColumn', 'Filter column heading (optional)', 'عنوان عمود التصفية (اختياري)'), text('contains', 'Keep rows containing (optional)', 'احتفظ بالصفوف التي تحتوي على (اختياري)'), text('sortColumn', 'Sort by column heading (optional)', 'رتّب حسب عنوان عمود (اختياري)'), select('sortDirection', 'Sort direction', 'اتجاه الترتيب', [['asc', 'A to Z / low to high', 'أ إلى ي / تصاعدي'], ['desc', 'Z to A / high to low', 'ي إلى أ / تنازلي']], 'asc')],
  imageCrop: [number('x', 'Left (px)', 'من اليسار (بكسل)', '0'), number('y', 'Top (px)', 'من الأعلى (بكسل)', '0'), number('width', 'Crop width (px; 0 = full)', 'عرض القص (بكسل؛ 0 = كامل)', '0'), number('height', 'Crop height (px; 0 = full)', '0 = كامل', '0')],
  imageRotate: [select('angle', 'Rotation', 'زاوية التدوير', angleOptions, '90')],
  imageFlip: [select('axis', 'Flip direction', 'اتجاه القلب', [['horizontal', 'Horizontal', 'أفقي'], ['vertical', 'Vertical', 'عمودي']])],
  imageWatermark: [text('text', 'Watermark text', 'نص العلامة المائية', '©'), color('color', 'Text color', 'لون النص', '#ffffff'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '36', 8, 160), select('position', 'Placement', 'الموضع', positionOptions)],
  imageText: [area('text', 'Caption', 'التعليق النصي', '', P('Type your caption', 'اكتب تعليقك')), color('color', 'Text color', 'لون النص', '#ffffff'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '42', 10, 180), select('position', 'Placement', 'الموضع', positionOptions, 'bottom-right')],
  imageAdjust: [number('amount', 'Effect amount', 'قوة التأثير', '1.2', 0, 3, 0.1)],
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
  videoTime: [number('time', 'Frame time (seconds)', 'وقت الإطار (ثوانٍ)', '0', 0, 86400, 0.1)],
  videoContact: [number('frames', 'Number of preview frames', 'عدد إطارات المعاينة', '6', 2, 20)],
  videoTrim: [number('start', 'Start time (seconds)', 'وقت البداية (ثوانٍ)', '0', 0, 86400, 0.1), number('end', 'End time (seconds)', 'وقت النهاية (ثوانٍ)', '5', 0.1, 86400, 0.1)],
  videoCrop: [number('x', 'Left crop (%)', 'قص من اليسار (%)', '10', 0, 90), number('y', 'Top crop (%)', 'قص من الأعلى (%)', '10', 0, 90), number('width', 'Crop width (%)', 'عرض القص (%)', '80', 10, 100), number('height', 'Crop height (%)', 'ارتفاع القص (%)', '80', 10, 100)],
  videoEffect: [number('amount', 'Effect amount', 'قوة التأثير', '1.25', 0, 3, 0.1)],
  videoSpeed: [select('speed', 'Playback speed', 'سرعة التشغيل', [['0.5', '0.5× slower', '0.5× أبطأ'], ['0.75', '0.75×', '0.75×'], ['1.25', '1.25×', '1.25×'], ['1.5', '1.5× faster', '1.5× أسرع'], ['2', '2× faster', '2× أسرع']], '1.5')],
  videoConvert: [select('format', 'Output format', 'صيغة الإخراج', [['webm', 'WebM', 'WebM'], ['mp4', 'MP4 (if supported)', 'MP4 (إذا كان مدعومًا)']], 'webm')],
  videoWatermark: [text('text', 'Watermark text', 'نص العلامة المائية', 'BMO Tools'), select('position', 'Placement', 'الموضع', positionOptions, 'bottom-right'), number('fontSize', 'Font size (px)', 'حجم الخط (بكسل)', '28', 10, 120)],
  videoQuality: [select('quality', 'Output quality', 'جودة الإخراج', [['low', 'Smaller file', 'ملف أصغر'], ['medium', 'Balanced', 'متوازنة']], 'low')],
  videoSplit: [number('splitAt', 'Split time (seconds)', 'وقت التقسيم (ثوانٍ)', '5', 0.1, 86400, 0.1)],
  pdfMaxPages: [number('maxPages', 'Maximum pages to scan', 'الحد الأقصى للصفحات', '50', 1, 100), number('rowTolerance', 'Row grouping tolerance (PDF points)', 'هامش تجميع الصفوف (نقاط PDF)', '3.5', 0.5, 20, 0.5), number('columnTolerance', 'Column grouping tolerance (PDF points)', 'هامش تجميع الأعمدة (نقاط PDF)', '14', 2, 50, 1), select('outputMode', 'Output layout', 'تخطيط الإخراج', [['single', 'One table / جدول واحد', 'جدول واحد'], ['per-page', 'Separate page outputs / مخرجات لكل صفحة', 'مخرجات منفصلة لكل صفحة']], 'single')],
  pdfPptx: [number('maxPages', 'Maximum pages', 'الحد الأقصى للصفحات', '50', 1, 50), number('scale', 'Render scale', 'دقة العرض', '1.5', 0.5, 2.5, 0.1)],
  jpegQuality: [number('quality', 'JPEG quality (0.1–1)', 'جودة JPEG (من 0.1 إلى 1)', '0.92', 0.1, 1, 0.01)],
  videoGif: [number('start', 'Start time (seconds)', 'وقت البداية (ثوانٍ)', '0', 0, 86400, 0.1), number('end', 'End time (blank = clip end)', 'وقت النهاية (اتركه فارغًا لنهاية المقطع)', '', 0, 86400, 0.1), number('fps', 'Frames per second', 'إطار في الثانية', '10', 1, 15, 1), number('resolution', 'Maximum width (px)', 'أقصى عرض (بكسل)', '480', 16, 640, 1)],
  audioTrim: [number('start', 'Start time (seconds)', 'وقت البداية (ثوانٍ)', '0', 0, 3600, 0.1), number('end', 'End time (blank = audio end)', 'وقت النهاية (اتركه فارغًا لنهاية الصوت)', '', 0, 3600, 0.1)],
  audioCompressor: [number('threshold', 'Threshold (dB)', 'العتبة (ديسيبل)', '-24', -100, 0, 1), number('knee', 'Knee (dB)', 'الانحناء (ديسيبل)', '30', 0, 40, 1), number('ratio', 'Compression ratio', 'نسبة الضغط', '12', 1, 20, 0.5), number('attack', 'Attack (seconds)', 'زمن الاستجابة (ثوانٍ)', '0.003', 0, 1, 0.001), number('release', 'Release (seconds)', 'زمن التحرير (ثوانٍ)', '0.25', 0, 1, 0.01)],
  audioFilter: [number('lowCut', 'Low-cut frequency (Hz)', 'تردد القطع المنخفض (هرتز)', '80', 0, 96000, 1), number('highCut', 'High-cut frequency (Hz; blank = automatic)', 'تردد القطع المرتفع (هرتز؛ فارغ = تلقائي)', '', 0, 96000, 1)],
  ocrLanguage: [select('language', 'OCR languages', 'لغات OCR', [['ara+eng', 'Arabic + English', 'العربية والإنجليزية'], ['ara', 'Arabic', 'العربية'], ['eng', 'English', 'الإنجليزية']], 'ara+eng')],
  modelFormat: [select('format', 'Output format', 'صيغة الإخراج', [['glb', 'GLB', 'GLB'], ['obj', 'OBJ', 'OBJ'], ['stl', 'STL', 'STL']], 'glb')],
  currencyPair: [number('amount', 'Amount', 'المبلغ', '100', 0, 1e15, 0.01), text('from', 'From currency (ISO code)', 'العملة الأصلية (رمز ISO)', 'USD'), text('to', 'To currency (ISO code)', 'العملة المطلوبة (رمز ISO)', 'EUR')],
  jsonXml: [area('text', 'JSON input', 'نص JSON', '{\n  "message": "Hello"\n}'), text('root', 'XML root element', 'عنصر جذر XML', 'root')],
  qrGenerator: [area('text', 'Text or URL for the QR code', 'النص أو الرابط داخل رمز QR', '', P('Paste text or a URL', 'الصق نصًا أو رابطًا'))],
  barcodeGenerator: [text('text', 'Printable ASCII value', 'قيمة ASCII قابلة للطباعة', 'ABC123')],
  invoiceGenerator: [text('from', 'From / business name', 'من / اسم النشاط'), text('to', 'Bill to', 'الفاتورة إلى'), text('invoiceNumber', 'Invoice number', 'رقم الفاتورة'), text('date', 'Invoice date (YYYY-MM-DD)', 'تاريخ الفاتورة (YYYY-MM-DD)'), text('currency', 'Currency symbol or code', 'رمز العملة أو اسمها', '$'), number('tax', 'Tax rate (%)', 'نسبة الضريبة (%)', '0', 0, 100, 0.1), area('items', 'Line items as JSON', 'بنود الفاتورة بصيغة JSON', '[{"description":"Service","quantity":1,"price":100}]', P('[{"description":"Service","quantity":1,"price":100}]', '[{"description":"خدمة","quantity":1,"price":100}]')), area('notes', 'Notes', 'ملاحظات')],
  resumeGenerator: [text('name', 'Full name', 'الاسم الكامل'), text('title', 'Professional title', 'المسمى المهني'), text('email', 'Email', 'البريد الإلكتروني'), text('phone', 'Phone', 'الهاتف'), text('location', 'Location', 'الموقع'), area('summary', 'Summary', 'نبذة مختصرة'), area('experience', 'Experience (one item per line)', 'الخبرة (كل عنصر في سطر)'), area('education', 'Education (one item per line)', 'التعليم (كل عنصر في سطر)'), area('skills', 'Skills (one item per line)', 'المهارات (كل عنصر في سطر)')],
};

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
  generators: Sparkles,
};
const toolIcons: Record<string, LucideIcon> = {
  pdfToText: AlignLeft, pdfRenderPng: FileImage, pdfRenderJpg: FileImage, pdfSplit: Scissors,
  pdfExtract: Scissors, pdfDelete: Scissors, pdfReorder: ListOrdered, pdfDuplicate: Copy, pdfPageNumbers: TextCursorInput, pdfBates: ListOrdered,
  pdfWatermark: Stamp, pdfHeaderFooter: BookOpen, pdfBlankPages: FileText, pdfCrop: Crop,
  pdfEditMetadata: SlidersHorizontal, pdfCleanMetadata: ShieldCheck, pdfFillForm: CheckCircle2,
  pdfFlattenForm: CheckCircle2, pdfPageReport: Info, pdfCompare: AlignLeft, pdfResave: FileText,
  pdfRasterCompress: FileImage, pdfProtect: ShieldCheck, pdfUnlock: KeyRound, docxToText: AlignLeft, docxToHtml: FileText,
  docxToMarkdown: FileText, docxToPdf: FileText, pdfToDocx: FileText, textToDocx: FileText,
  markdownToDocx: FileText, htmlToDocx: FileText, textToPdf: FileText, csvToDocxTable: Table2,
  xlsxToCsv: Table2, xlsxToJson: Table2, xlsxToHtml: Table2, xlsxToMarkdown: Table2,
  xlsxToTsv: Table2, xlsxCleanRows: Scissors, xlsxMergeSheets: Columns2,
  xlsxSplitSheets: Scissors, xlsxToPdf: FileText, csvToXlsx: Table2, jsonToXlsx: Table2,
  tsvToXlsx: Table2, csvToJsonFile: Table2, csvMerge: Columns2, csvSplit: Scissors,
  csvToHtml: FileText, csvToXml: FileText, xmlToCsv: Table2, csvClean: WandSparkles,
  csvFilterSort: SlidersHorizontal, imageCrop: Crop, imageRotate: RotateCw, imageFlip: FlipHorizontal,
  imageWatermark: Stamp, imageText: TextCursorInput, imageGrayscale: Palette, imageSepia: Palette,
  imageInvert: Palette, imageBrightness: SlidersHorizontal, imageContrast: SlidersHorizontal,
  imageSaturation: Palette, imageBlur: Brush, imageSharpen: Brush, imagePixelate: Grid2X2,
  imageRounded: Crop, imageBorder: FileImage, imageBackground: Palette, imageChromaKey: WandSparkles,
  imageCollage: Columns2, imageContact: Grid2X2, imageGridSplit: Scissors, imagePadding: Maximize2,
  imageTile: Grid2X2, imageBatchResize: Maximize2, imageMeme: TextCursorInput, imageUpscale: WandSparkles,
  videoMetadata: Info, videoThumbnail: Play, videoContact: Film, videoTrim: Scissors,
  videoMute: VolumeX, videoAudio: AudioLines, videoCrop: Crop, video720: Maximize2,
  video480: Maximize2, videoRotate: RotateCw, videoFlip: FlipHorizontal, videoGrayscale: Palette,
  videoSepia: Palette, videoBlur: Brush, videoBrightness: SlidersHorizontal,
  videoContrast: SlidersHorizontal, videoSaturation: Palette, videoSpeed: Play,
  videoWatermark: Stamp, videoPortrait: Video, videoSquare: Video, videoConvert: Film,
  videoCompress: SlidersHorizontal, videoMerge: Columns2, videoSplit: Scissors,
  pdfToExcel: Table2, bankStatementToCsv: Table2, pdfToPptx: FileText,
  heicToJpg: FileImage, videoToGif: Film,
  mp3ToWav: AudioLines, m4aToMp3: AudioLines, videoToMp3: AudioLines,
  audioCutter: Scissors, audioCompressor: SlidersHorizontal, audioNoiseFilter: AudioLines, voiceRecorder: AudioLines,
  ocrLocal: TextCursorInput, dxfToSvg: Crop, modelConvert: Film, currencyConverter: SlidersHorizontal,
  jsonToXml: FileText, htmlFormatter: AlignLeft, cssMinifier: SlidersHorizontal,
  sqlFormatter: Table2, qrGenerator: Grid2X2, barcodeGenerator: Grid2X2,
  invoiceGenerator: FileText, resumeGenerator: FileText, speechToText: AudioLines,
};

const raw = manifest as {
  groups: SecondToolGroup[];
  tools: Array<Omit<SecondTool, 'fields' | 'icon' | 'category' | 'titleKey' | 'descKey' | 'searchTerms'>>;
};
export const secondToolGroups = raw.groups;
export const secondTools: SecondTool[] = raw.tools.map((item) => ({
  ...item,
  fields: formProfiles[item.form] ?? [],
  icon: toolIcons[item.op] ?? groupIcons[item.group] ?? Sparkles,
  category: item.group,
  titleKey: `second.${item.id}.title`,
  descKey: `second.${item.id}.desc`,
  searchTerms: [item.title.en, item.title.ar, item.description.en, item.description.ar, item.group],
}));
export const secondToolById = Object.fromEntries(secondTools.map((item) => [item.id, item])) as Record<string, SecondTool>;
export const secondToolGroupBySlug = Object.fromEntries(secondToolGroups.map((item) => [item.slug, item])) as Record<string, SecondToolGroup>;
export const secondToolIds = new Set(secondTools.map((item) => item.id));
export const secondToolItems: ToolItem[] = secondTools.map(({ id, titleKey, descKey, icon, category, searchTerms }) => ({ id, titleKey, descKey, icon, color: category === 'documents' ? 'rose' : category === 'spreadsheets' ? 'teal' : category === 'image-editing' ? 'pink' : 'violet', category, searchTerms }));
