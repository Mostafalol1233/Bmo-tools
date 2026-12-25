import { ArrowLeft, Home as HomeIcon, Languages } from 'lucide-react';
import { useLocation, useRoute } from 'wouter';
import CalculatorModal from '@/components/calculator-modal';
import ScientificCalculator from '@/components/scientific-calculator';
import MetaTags from '@/components/meta-tags';
import SEOSchema from '@/components/seo-schema';
import { useLanguage } from '@/contexts/LanguageContext';
import { tools } from '@/pages/home';
import { Button } from '@/components/ui/button';
import SecondToolContent from '@/components/second-tool-content';
import ZipTools from '@/components/zip-tools';
import DelimitedConverter from '@/components/delimited-converter';
import { secondToolById } from '@/lib/second-tool-catalog';

export default function ToolPage() {
  const [, params] = useRoute('/tools/:id');
  const [, setLocation] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const tool = tools.find((item) => item.id === params?.id);
  const secondTool = params?.id ? secondToolById[params.id] : undefined;
  const standaloneTool = params?.id === 'scientific-calculator' || params?.id === 'zip-creator' || params?.id === 'zip-extractor';
  const delimitedTool = params?.id === 'csv-to-tsv' || params?.id === 'tsv-to-csv';

  if (!tool) {
    setLocation('/');
    return null;
  }

  const title = `${t(tool.titleKey)} | BMO Tools`;
  const description = t(tool.descKey);

  return (
    <main className="min-h-screen bg-[#f5f7fb] px-4 py-5 text-slate-900 sm:px-6 lg:px-8">
      <MetaTags title={title} description={description} url={`/tools/${tool.id}`} keywords={`${t(tool.titleKey)}, ${tool.id}, BMO Tools`} />
      <SEOSchema type="tool" toolName={t(tool.titleKey)} toolDescription={description} toolId={tool.id} />
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur sm:px-6">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-950" aria-label={language === 'ar' ? 'العودة إلى BMO Tools' : 'Back to BMO Tools'}>
            <HomeIcon size={17} className="text-blue-700" /> BMO Tools
          </a>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-full" onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}>
              <Languages size={15} className="me-1.5" /> {language === 'ar' ? 'English' : 'العربية'}
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setLocation('/')}>
              <ArrowLeft size={15} className="me-1.5" /> {language === 'ar' ? 'كل الأدوات' : 'All tools'}
            </Button>
          </div>
        </header>
        <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{t(`category.${tool.category}`)}</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{t(tool.titleKey)}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{description}</p>
          <p className="mt-5 text-sm text-slate-500">{secondTool
            ? language === 'ar' ? 'تتم المعالجة في متصفحك؛ وقد تحتاج بعض الأدوات إلى اتصال لتحميل النماذج أو البيانات.' : 'Processing happens in your browser; some tools may need a connection to load models or data.'
            : language === 'ar' ? 'تعمل الأداة مباشرة في متصفحك.' : 'This tool runs directly in your browser.'}</p>
        </section>
        {delimitedTool
          ? <DelimitedConverter from={tool.id === 'csv-to-tsv' ? 'csv' : 'tsv'} to={tool.id === 'csv-to-tsv' ? 'tsv' : 'csv'} />
          : tool.id === 'scientific-calculator'
          ? <div className="mt-6"><ScientificCalculator /></div>
          : tool.id === 'zip-creator'
            ? <div className="mt-6"><ZipTools mode="create" /></div>
            : tool.id === 'zip-extractor'
              ? <div className="mt-6"><ZipTools mode="extract" /></div>
              : secondTool && <div className="mt-6"><SecondToolContent toolId={tool.id} /></div>}
      </div>
      {!secondTool && !standaloneTool && !delimitedTool && <CalculatorModal toolId={tool.id} onClose={() => setLocation('/')} />}
    </main>
  );
}
