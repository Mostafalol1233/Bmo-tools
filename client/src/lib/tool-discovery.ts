import type { ToolItem } from '@/components/tool-card';

export type ToolSearchLanguage = 'ar' | 'en';
export type ToolSearchOptions = {
  query: string;
  activeCategory: string;
  favoritesOnly: boolean;
  favorites: readonly string[];
  translate: (language: ToolSearchLanguage, key: string) => string;
};

export const normalizeToolSearch = (value: string) => value.normalize('NFKD').toLocaleLowerCase()
  .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا')
  .replace(/ى/g, 'ي');

function searchScore(tool: ToolItem, query: string, translate: ToolSearchOptions['translate']) {
  const title = normalizeToolSearch(['ar', 'en'].map((language) => translate(language as ToolSearchLanguage, tool.titleKey)).join(' '));
  const id = normalizeToolSearch(tool.id.replaceAll('-', ' '));
  const category = normalizeToolSearch([
    tool.category,
    translate('ar', `category.${tool.category}`),
    translate('en', `category.${tool.category}`),
  ].join(' '));
  const terms = normalizeToolSearch(tool.searchTerms.join(' '));
  const descriptions = normalizeToolSearch(['ar', 'en'].map((language) => translate(language as ToolSearchLanguage, tool.descKey)).join(' '));
  const searchable = [id, category, title, terms, descriptions].join(' ');
  if (!query || !searchable.includes(query)) return { matches: !query, score: 0 };

  if (title === query || id === query) return { matches: true, score: 6 };
  if (title.startsWith(query) || id.startsWith(query)) return { matches: true, score: 5 };
  if (title.includes(query) || id.includes(query)) return { matches: true, score: 4 };
  if (terms.includes(query)) return { matches: true, score: 3 };
  if (descriptions.includes(query)) return { matches: true, score: 2 };
  return { matches: true, score: 1 };
}

export function filterAndRankTools<T extends ToolItem>(tools: readonly T[], options: ToolSearchOptions): T[] {
  const query = normalizeToolSearch(options.query.trim());
  return tools.map((tool, index) => {
    const search = searchScore(tool, query, options.translate);
    const matchesCategory = options.activeCategory === 'all' || tool.category === options.activeCategory;
    const matchesFavorite = !options.favoritesOnly || options.favorites.includes(tool.id);
    return { tool, index, score: search.score, matches: search.matches && matchesCategory && matchesFavorite };
  })
    .filter((entry) => entry.matches)
    .sort((left, right) => right.score - left.score || left.index - right.index)
    .map(({ tool }) => tool);
}
