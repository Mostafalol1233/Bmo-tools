import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  FileArchive,
  BarChart3,
  BriefcaseBusiness,
  Calculator,
  Calendar,
  CalendarDays,
  CalendarPlus,
  Check,
  ChevronDown,
  Clock3,
  Dices,
  GraduationCap,
  HeartPulse,
  FileText,
  Grid2X2,
  Languages,
  Landmark,
  KeyRound,
  LockKeyhole,
  Mail,
  Menu,
  Palette,
  Percent,
  Receipt,
  Ruler,
  Search,
  ShieldCheck,
  Bookmark,
  Tag,
  Timer,
  TrendingUp,
  Type,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { Link } from 'wouter';
import ToolCard, { type ToolItem } from '@/components/tool-card';
import SEOSchema from '@/components/seo-schema';
import MetaTags from '@/components/meta-tags';
import { translateForLanguage, useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { additionalTools } from '@/lib/additional-tool-catalog';
import { secondToolGroups, secondToolItems } from '@/lib/second-tool-catalog';
import { filterAndRankTools } from '@/lib/tool-discovery';

export const tools: ToolItem[] = [
  { id: 'age-calculator', titleKey: 'age-calculator.title', descKey: 'age-calculator.desc', icon: CalendarDays, color: 'sky', category: 'date', searchTerms: ['age', 'birthday', 'ميلاد', 'عمر'] },
  { id: 'date-converter', titleKey: 'date-converter.title', descKey: 'date-converter.desc', icon: Calendar, color: 'violet', category: 'date', searchTerms: ['hijri', 'gregorian', 'هجري', 'ميلادي'] },
  { id: 'bmi-calculator', titleKey: 'bmi-calculator.title', descKey: 'bmi-calculator.desc', icon: HeartPulse, color: 'rose', category: 'health', searchTerms: ['weight', 'height', 'body mass', 'وزن', 'طول'] },
  { id: 'percentage-calculator', titleKey: 'percentage-calculator.title', descKey: 'percentage-calculator.desc', icon: Percent, color: 'indigo', category: 'math', searchTerms: ['percent', 'ratio', 'نسبة', 'مئوية'] },
  { id: 'random-generator', titleKey: 'random-generator.title', descKey: 'random-generator.desc', icon: Dices, color: 'amber', category: 'math', searchTerms: ['random', 'dice', 'عشوائي', 'أرقام'] },
  { id: 'countdown-timer', titleKey: 'countdown-timer.title', descKey: 'countdown-timer.desc', icon: Timer, color: 'teal', category: 'date', searchTerms: ['countdown', 'timer', 'وقت', 'عداد'] },
  { id: 'date-difference', titleKey: 'date-difference.title', descKey: 'date-difference.desc', icon: Clock3, color: 'blue', category: 'date', searchTerms: ['days between', 'duration', 'المدة', 'الفرق'] },
  { id: 'tax-calculator', titleKey: 'tax-calculator.title', descKey: 'tax-calculator.desc', icon: Receipt, color: 'emerald', category: 'money', searchTerms: ['vat', 'sales tax', 'ضريبة', 'سعر'] },
  { id: 'sqrt-calculator', titleKey: 'sqrt-calculator.title', descKey: 'sqrt-calculator.desc', icon: Calculator, color: 'orange', category: 'math', searchTerms: ['square root', 'جذر', 'رياضيات'] },
  { id: 'gpa-calculator', titleKey: 'gpa-calculator.title', descKey: 'gpa-calculator.desc', icon: GraduationCap, color: 'pink', category: 'study', searchTerms: ['grade', 'school', 'university', 'معدل', 'دراسة'] },
  { id: 'unit-converter', titleKey: 'unit-converter.title', descKey: 'unit-converter.desc', icon: Ruler, color: 'cyan', category: 'utility', searchTerms: ['length', 'weight', 'temperature', 'تحويل', 'وحدات'] },
  { id: 'password-generator', titleKey: 'password-generator.title', descKey: 'password-generator.desc', icon: KeyRound, color: 'slate', category: 'utility', searchTerms: ['password', 'security', 'كلمة مرور', 'أمان'] },
  { id: 'text-encoder', titleKey: 'text-encoder.title', descKey: 'text-encoder.desc', icon: LockKeyhole, color: 'violet', category: 'text', searchTerms: ['encode', 'decode', 'base64', 'تشفير', 'ترميز'] },
  { id: 'color-palette', titleKey: 'color-palette.title', descKey: 'color-palette.desc', icon: Palette, color: 'rose', category: 'text', searchTerms: ['color', 'hex', 'rgb', 'ألوان'] },
  { id: 'discount-calculator', titleKey: 'discount-calculator.title', descKey: 'discount-calculator.desc', icon: Tag, color: 'emerald', category: 'money', searchTerms: ['sale', 'savings', 'تخفيض', 'خصم'] },
  { id: 'tip-calculator', titleKey: 'tip-calculator.title', descKey: 'tip-calculator.desc', icon: Users, color: 'amber', category: 'money', searchTerms: ['tip', 'split bill', 'restaurant', 'إكرامية', 'فاتورة'] },
  { id: 'loan-calculator', titleKey: 'loan-calculator.title', descKey: 'loan-calculator.desc', icon: Landmark, color: 'blue', category: 'money', searchTerms: ['loan', 'installment', 'interest', 'قرض', 'قسط'] },
  { id: 'compound-interest', titleKey: 'compound-interest.title', descKey: 'compound-interest.desc', icon: TrendingUp, color: 'teal', category: 'money', searchTerms: ['compound', 'savings', 'growth', 'ادخار', 'عائد'] },
  { id: 'salary-calculator', titleKey: 'salary-calculator.title', descKey: 'salary-calculator.desc', icon: Wallet, color: 'green', category: 'money', searchTerms: ['salary', 'hourly', 'pay', 'راتب', 'أجر'] },
  { id: 'text-counter', titleKey: 'text-counter.title', descKey: 'text-counter.desc', icon: Type, color: 'indigo', category: 'text', searchTerms: ['words', 'characters', 'reading time', 'كلمات', 'حروف'] },
  { id: 'case-converter', titleKey: 'case-converter.title', descKey: 'case-converter.desc', icon: Type, color: 'sky', category: 'text', searchTerms: ['uppercase', 'lowercase', 'title case', 'حروف كبيرة', 'تنسيق'] },
  { id: 'average-calculator', titleKey: 'average-calculator.title', descKey: 'average-calculator.desc', icon: BarChart3, color: 'pink', category: 'math', searchTerms: ['mean', 'median', 'statistics', 'متوسط', 'إحصاءات'] },
  { id: 'date-calculator', titleKey: 'date-calculator.title', descKey: 'date-calculator.desc', icon: CalendarPlus, color: 'orange', category: 'date', searchTerms: ['add days', 'subtract months', 'تاريخ', 'إضافة أيام'] },
  { id: 'percentage-change', titleKey: 'percentage-change.title', descKey: 'percentage-change.desc', icon: Activity, color: 'cyan', category: 'math', searchTerms: ['percent increase', 'growth rate', 'تغير', 'زيادة', 'انخفاض'] },
  { id: 'pdf-toolkit', titleKey: 'pdf-toolkit.title', descKey: 'pdf-toolkit.desc', icon: FileText, color: 'rose', category: 'documents', searchTerms: ['pdf', 'merge', 'split', 'rotate', 'pages', 'images', 'document', 'دمج', 'تقسيم', 'تدوير', 'صور'] },
  { id: 'zip-creator', titleKey: 'zip-creator.title', descKey: 'zip-creator.desc', icon: FileArchive, color: 'blue', category: 'documents', searchTerms: ['zip', 'archive', 'compress files', 'download zip', 'ضغط', 'أرشيف', 'ملف مضغوط'] },
  { id: 'zip-extractor', titleKey: 'zip-extractor.title', descKey: 'zip-extractor.desc', icon: FileArchive, color: 'violet', category: 'documents', searchTerms: ['zip', 'unzip', 'extract archive', 'decompress', 'فك الضغط', 'استخراج', 'أرشيف'] },
  ...additionalTools,
  ...secondToolItems,
];

const categories = ['all', 'ai', 'developer', 'productivity', 'media', 'math', 'date', 'money', 'health', 'study', 'text', 'utility', 'documents', ...secondToolGroups.filter(({ slug }) => slug !== 'documents').map(({ slug }) => slug)] as const;
const favoriteStorageKey = 'bmo-favorite-tools';

function loadFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = JSON.parse(window.localStorage.getItem(favoriteStorageKey) || '[]');
    return Array.isArray(stored) ? stored.filter((value): value is string => typeof value === 'string') : [];
  } catch {
    return [];
  }
}

export default function Home() {
  const [search, setSearch] = useState(() => typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('q') || '');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    window.localStorage.setItem(favoriteStorageKey, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'Escape' && document.activeElement === searchRef.current) {
        setSearch('');
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const filteredTools = useMemo(() => {
    return filterAndRankTools(tools, {
      query: search,
      activeCategory,
      favoritesOnly,
      favorites,
      translate: translateForLanguage,
    });
  }, [activeCategory, favorites, favoritesOnly, search]);

  const toggleFavorite = (toolId: string) => {
    setFavorites((current) => current.includes(toolId)
      ? current.filter((id) => id !== toolId)
      : [...current, toolId]);
  };

  const quickTools = ['age-calculator', 'unit-converter', 'discount-calculator']
    .map((id) => tools.find((tool) => tool.id === id)!)
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#f3f6fc] text-slate-900">
      <MetaTags />
      <SEOSchema type="website" />

      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="inline-flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl shadow-lg shadow-blue-950/20">
              <img src="/favicon.svg" alt="" width="40" height="40" />
            </span>
            <span>
              <span className="block text-base font-extrabold tracking-tight text-slate-950">{t('site.brand')}</span>
              <span className="block text-[10px] font-semibold tracking-wide text-slate-400">{language === 'ar' ? 'أدواتك اليومية' : 'Everyday tools'}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
            <a href="#tools" className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">{t('nav.tools')}</a>
            <a href="#about" className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">{t('nav.about')}</a>
            <a href="#contact" className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">{t('nav.contact')}</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-full border-slate-200 bg-white px-3" onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}>
              <Languages size={15} className="me-1.5" />
              {t('lang.switch')}
            </Button>
            <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 md:hidden" aria-label={language === 'ar' ? 'فتح القائمة' : 'Open menu'} onClick={() => setMobileMenuOpen((open) => !open)}>
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && <nav className="grid gap-1 border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          {[
            ['#tools', t('nav.tools')],
            ['#about', t('nav.about')],
            ['#contact', t('nav.contact')],
          ].map(([href, label]) => <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">{label}</a>)}
        </nav>}
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 pb-16 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        <section className="hero-panel relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#101a32] via-[#14264a] to-[#173b79] shadow-2xl shadow-blue-950/20 ring-1 ring-white/10">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="relative grid min-h-[380px] items-center gap-8 px-6 py-9 sm:px-10 lg:grid-cols-[1.15fr_.85fr] lg:px-14 lg:py-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
                <Grid2X2 size={14} className="text-amber-300" /> {t('hero.badge')}
              </span>
              <h1 className="mt-5 text-3xl font-black leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t('hero.title')} <span className="hero-highlight">{t('hero.accent')}</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">{t('hero.description')}</p>

              <div className="mt-7 flex items-center gap-2 rounded-2xl border border-white/30 bg-white p-2 shadow-xl shadow-black/20 focus-within:ring-4 focus-within:ring-blue-400/30">
                <Search size={19} className="ms-2 shrink-0 text-slate-400" aria-hidden="true" />
                <input
                  ref={searchRef}
                  id="tool-search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyDown={(event) => { if (event.key === 'Escape') setSearch(''); }}
                  placeholder={t('search.placeholder')}
                  autoComplete="off"
                  className="min-w-0 flex-1 border-0 bg-transparent px-2 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  aria-label={t('search.placeholder')}
                />
                {search ? <button type="button" onClick={() => setSearch('')} aria-label={t('search.clear')} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"><X size={16} /></button> : <kbd className="hidden rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-400 sm:block">⌘ K</kbd>}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs" aria-label={t('search.suggestions')}>
                <span className="me-1 text-slate-400">{t('search.try')}</span>
                {['pdf', 'images', 'convert', 'json', 'calculators'].map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => setSearch(suggestion)} className={`rounded-full border px-2.5 py-1 font-semibold transition ${search.toLocaleLowerCase() === suggestion ? 'border-blue-300 bg-blue-500/20 text-blue-100' : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:bg-white/10 hover:text-white'}`}>
                    {t(`search.suggestion.${suggestion}`)}
                  </button>
                ))}
              </div>

              <nav className="mt-4" aria-label={t('hero.quickTitle')}>
                <p className="mb-2 text-[11px] font-semibold text-blue-100/80">{t('hero.quickTitle')}</p>
                <div className="flex flex-wrap gap-2">
                  {quickTools.map((tool) => {
                    const Icon = tool.icon;
                    return <Link key={tool.id} href={`/tools/${tool.id}`} className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 text-blue-100"><Icon size={14} aria-hidden="true" /></span>
                      {t(tool.titleKey)}
                      <ArrowUpRight size={12} className="text-blue-200" aria-hidden="true" />
                    </Link>;
                  })}
                </div>
              </nav>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5"><span className="text-lg font-black text-white">{tools.length}</span> {t('hero.stat.tools')}</span>
                <span className="hidden h-4 w-px bg-white/15 sm:block" />
                <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-emerald-300" /> {t('hero.stat.free')}</span>
                <span className="hidden h-4 w-px bg-white/15 sm:block" />
                <span className="inline-flex items-center gap-1.5"><Languages size={14} className="text-blue-200" /> {language === 'ar' ? 'العربية والإنجليزية' : 'Arabic & English'}</span>
              </div>
            </div>

            <div className="relative mx-auto hidden h-[300px] w-full max-w-[410px] lg:block" aria-hidden="true">
              <div className="absolute inset-7 rounded-full bg-gradient-to-br from-blue-400/30 via-violet-500/20 to-amber-300/20 blur-3xl" />
              <div className="absolute end-4 top-7 w-64 rotate-[-7deg] rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">{language === 'ar' ? 'مساحة BMO' : 'BMO workspace'}</span>
                  <span className="rounded-full bg-emerald-300/15 px-2 py-1 text-[10px] font-bold text-emerald-200">{language === 'ar' ? 'جاهزة' : 'READY'}</span>
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white p-3 text-slate-900 shadow-lg">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Calculator size={19} /></span>
                  <span><span className="block text-xs font-bold">{language === 'ar' ? 'حساب سريع' : 'Quick calculation'}</span><span className="mt-1 block text-[10px] text-slate-500">{language === 'ar' ? 'إجابة واضحة في ثوانٍ' : 'A clear answer in seconds'}</span></span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[CalendarDays, Percent, Ruler].map((Icon, index) => <div key={index} className="flex h-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white"><Icon size={20} /></div>)}
                </div>
              </div>
              <div className="absolute bottom-3 start-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-white p-3 shadow-2xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><Bookmark size={19} fill="currentColor" /></span>
                <span><span className="block text-xs font-bold text-slate-900">{language === 'ar' ? 'أدواتك المحفوظة' : 'Your favorites'}</span><span className="mt-1 block text-[10px] text-slate-500">{language === 'ar' ? 'محفوظة على هذا الجهاز' : 'Saved on this device'}</span></span>
              </div>
              <div className="absolute bottom-5 end-0 rounded-2xl border border-white/15 bg-[#182746] p-3 text-white shadow-xl">
                <div className="flex items-center gap-2"><ShieldCheck size={17} className="text-emerald-300" /><span className="text-xs font-semibold">{language === 'ar' ? 'بدون تسجيل' : 'No sign-up needed'}</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="tools" className="scroll-mt-24 pt-14">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> {t('site.brand')}</div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{t('tools.select')}</h2>
              <p className="mt-2 text-sm text-slate-500">{t('tools.sectionSubtitle')}</p>
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
              <Button type="button" variant={favoritesOnly ? 'default' : 'outline'} size="sm" className="rounded-full" onClick={() => setFavoritesOnly((value) => !value)}>
                <Bookmark size={15} className="me-1.5" fill={favoritesOnly ? 'currentColor' : 'none'} />
                {favoritesOnly ? t('tools.showAll') : t('tools.showFavorites')}
                {favorites.length > 0 && <span className="ms-1 rounded-full bg-white/20 px-1.5 text-[10px]">{favorites.length}</span>}
              </Button>
              <span className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">{filteredTools.length} / {tools.length} {t('tools.count')}</span>
            </div>
          </div>

          <div className="mb-5 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={t('tools.select')}>
            {categories.map((category) => {
              const active = activeCategory === category;
              return <button key={category} type="button" role="tab" aria-selected={active} onClick={() => setActiveCategory(category)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${active ? 'bg-slate-950 text-white shadow-md' : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950'}`}>
                {t(`category.${category}`)}
              </button>;
            })}
          </div>

          <div className="mb-4 flex min-h-6 items-center justify-between gap-3 text-xs text-slate-500" aria-live="polite">
            <span>{search ? `${t('search.showing')} “${search}”` : t('search.browseHint')}</span>
            {search && <button type="button" onClick={() => setSearch('')} className="font-semibold text-blue-700 hover:text-blue-900">{t('search.clear')}</button>}
          </div>

          {filteredTools.length > 0 ? <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTools.map((tool) => <ToolCard key={tool.id} tool={tool} favorite={favorites.includes(tool.id)} onToggleFavorite={() => toggleFavorite(tool.id)} />)}
          </div> : <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500"><Search size={22} /></div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{t('tools.emptyTitle')}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">{t('tools.emptyText')}</p>
            <Button variant="outline" className="mt-5 rounded-full" onClick={() => { setSearch(''); setActiveCategory('all'); setFavoritesOnly(false); }}>{t('tools.reset')}</Button>
          </div>}

          <aside className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-5 text-center sm:flex-row sm:text-start" aria-label={t('ads.text')}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><ArrowDownToLine size={18} /></span>
              <div><p className="text-sm font-semibold text-slate-700">{t('ads.text')}</p><p className="mt-1 text-xs text-slate-500">{t('ads.slot')}</p></div>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">728 × 90</span>
          </aside>
        </section>

        <section className="mt-16 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div id="about" className="scroll-mt-24 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200/80 sm:p-9">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><BriefcaseBusiness size={20} /></span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-950">{t('about.title')}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">{t('about.mostafa.description')}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 font-bold text-white">MM</div>
              <div><p className="font-bold text-slate-900">{t('about.mostafa.name')}</p><p className="mt-0.5 text-xs text-slate-500">{t('about.mostafa.title')}</p></div>
              <a href="https://www.iammo.dev/" target="_blank" rel="noopener noreferrer" className="ms-auto inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
                {t('about.mostafa.website')} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div id="contact" className="scroll-mt-24 rounded-3xl bg-[#111c33] p-7 text-white shadow-lg shadow-slate-900/10 sm:p-9">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-blue-200"><Mail size={20} /></span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight">{t('contact.title')}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{t('contact.description')}</p>
            <div className="mt-6 grid gap-3">
              <a href="mailto:contact@iammo.dev" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                <span><span className="block text-xs font-semibold text-slate-300">{t('contact.email.title')}</span><span className="mt-1 block text-sm font-semibold">contact@iammo.dev</span></span>
                <ArrowUpRight size={17} className="text-blue-200" />
              </a>
              <a href="https://www.iammo.dev/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                <span><span className="block text-xs font-semibold text-slate-300">{t('contact.website.title')}</span><span className="mt-1 block text-sm">{t('contact.website.description')}</span></span>
                <ArrowUpRight size={17} className="text-blue-200" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-7 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
          <div><p className="font-extrabold tracking-tight text-slate-900">{t('footer.title')}</p><p className="mt-1 text-xs text-slate-500">{t('footer.subtitle')}</p></div>
          <p className="text-xs text-slate-500">{t('footer.copyright')} <span className="mx-1 text-slate-300">•</span> {t('footer.developed')} <a href="https://www.iammo.dev/" className="font-semibold text-blue-700 hover:underline">{t('about.mostafa.name')}</a></p>
        </div>
      </footer>

    </div>
  );
}
