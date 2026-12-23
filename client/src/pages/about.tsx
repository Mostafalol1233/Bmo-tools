import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import MetaTags from '@/components/meta-tags';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const title = ar ? 'عن BMO Tools' : 'About BMO Tools';
  const description = ar
    ? 'أدوات عملية للنصوص والحسابات والملفات والوسائط، في مكان واحد.'
    : 'Practical tools for text, calculations, documents, and media, all in one place.';

  return (
    <main className="min-h-screen bg-[#f5f7fb] px-4 py-8 text-slate-900 sm:px-6">
      <MetaTags title={`${title} | BMO Tools`} description={description} url="/about" />
      <div className="mx-auto max-w-3xl">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> {ar ? 'كل الأدوات' : 'All tools'}
        </a>
        <section className="mt-6 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">BMO Tools</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-4 text-base leading-8 text-slate-600">{description}</p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {ar ? 'تعمل العديد من الأدوات محليًا في متصفحك. راجع إرشادات كل أداة لمعرفة طريقة عملها وحدودها.' : 'Many tools run locally in your browser. Check each tool’s instructions for its capabilities and limits.'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="mailto:contact@iammo.dev" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">
              <Mail size={16} aria-hidden="true" /> contact@iammo.dev
            </a>
            <a href="https://www.iammo.dev/" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              {ar ? 'الموقع الشخصي' : 'Personal website'} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
