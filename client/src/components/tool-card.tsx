import { Bookmark, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';

export interface ToolItem {
  id: string;
  titleKey: string;
  descKey: string;
  icon: LucideIcon;
  color: string;
  category: string;
  searchTerms: string[];
}

interface ToolCardProps {
  tool: ToolItem;
  favorite: boolean;
  onToggleFavorite: () => void;
}

const colorClasses: Record<string, string> = {
  sky: 'bg-sky-50 text-sky-700 ring-sky-100 group-hover:bg-sky-100',
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100 group-hover:bg-emerald-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100 group-hover:bg-amber-100',
  violet: 'bg-violet-50 text-violet-700 ring-violet-100 group-hover:bg-violet-100',
  rose: 'bg-rose-50 text-rose-700 ring-rose-100 group-hover:bg-rose-100',
  indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-100 group-hover:bg-indigo-100',
  teal: 'bg-teal-50 text-teal-700 ring-teal-100 group-hover:bg-teal-100',
  blue: 'bg-blue-50 text-blue-700 ring-blue-100 group-hover:bg-blue-100',
  orange: 'bg-orange-50 text-orange-700 ring-orange-100 group-hover:bg-orange-100',
  pink: 'bg-pink-50 text-pink-700 ring-pink-100 group-hover:bg-pink-100',
  cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-100 group-hover:bg-cyan-100',
  slate: 'bg-slate-100 text-slate-700 ring-slate-200 group-hover:bg-slate-200',
  green: 'bg-green-50 text-green-700 ring-green-100 group-hover:bg-green-100',
};

const categoryClasses: Record<string, string> = {
  ai: 'bg-violet-50 text-violet-700',
  developer: 'bg-blue-50 text-blue-700',
  productivity: 'bg-amber-50 text-amber-700',
  media: 'bg-pink-50 text-pink-700',
  math: 'bg-blue-50 text-blue-700',
  date: 'bg-violet-50 text-violet-700',
  money: 'bg-emerald-50 text-emerald-700',
  health: 'bg-rose-50 text-rose-700',
  study: 'bg-amber-50 text-amber-700',
  text: 'bg-indigo-50 text-indigo-700',
  documents: 'bg-rose-50 text-rose-700',
  spreadsheets: 'bg-emerald-50 text-emerald-700',
  'image-editing': 'bg-pink-50 text-pink-700',
  'video-editing': 'bg-violet-50 text-violet-700',
  'audio-editing': 'bg-cyan-50 text-cyan-700',
  ocr: 'bg-teal-50 text-teal-700',
  'cad-3d': 'bg-indigo-50 text-indigo-700',
  'currency-tools': 'bg-emerald-50 text-emerald-700',
  'developer-tools': 'bg-blue-50 text-blue-700',
  generators: 'bg-amber-50 text-amber-700',
  utility: 'bg-slate-100 text-slate-700',
};

export default function ToolCard({ tool, favorite, onToggleFavorite }: ToolCardProps) {
  const { t } = useLanguage();
  const Icon = tool.icon;

  return (
    <article className="group relative h-full">
      <Link
        href={`/tools/${tool.id}`}
        className="tool-card flex h-full min-h-[208px] w-full flex-col items-start rounded-[1.35rem] border border-slate-200/80 bg-gradient-to-b from-white to-[#fbfcff] p-5 text-start shadow-sm shadow-slate-900/[0.03] transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:min-h-[220px]"
      >
        <div className="mb-5 flex w-full items-start justify-between gap-3 pe-10">
          <span className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 transition-colors ${colorClasses[tool.color] || colorClasses.sky}`}>
            <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${categoryClasses[tool.category] || categoryClasses.utility}`}>
            {t(`category.${tool.category}`)}
          </span>
        </div>
        <h3 className="mb-2 text-[15px] font-bold tracking-tight text-slate-900 sm:text-base">{t(tool.titleKey)}</h3>
        <p className="mb-5 line-clamp-2 text-sm leading-6 text-slate-500">{t(tool.descKey)}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
          {t('tools.open')}
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </Link>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onToggleFavorite();
        }}
        aria-label={favorite ? t('tools.removeFavorite') : t('tools.addFavorite')}
        aria-pressed={favorite}
        className={`absolute end-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${favorite ? 'border-blue-200 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white/95 text-slate-400 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700'}`}
      >
        <Bookmark size={16} fill={favorite ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
    </article>
  );
}
