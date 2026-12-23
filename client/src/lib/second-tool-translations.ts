import manifest from './second-tool-manifest.json';

type Language = 'ar' | 'en';
type LocalizedValue = { en: string; ar: string };
const catalog = manifest as {
  groups: Array<{ slug: string; title: LocalizedValue; description: LocalizedValue; intro: LocalizedValue }>;
  tools: Array<{ id: string; title: LocalizedValue; description: LocalizedValue }>;
};

function translationsFor(language: Language): Record<string, string> {
  const values: Record<string, string> = {};
  for (const group of catalog.groups) {
    values[`category.${group.slug}`] = group.title[language];
    values[`second.group.${group.slug}.title`] = group.title[language];
    values[`second.group.${group.slug}.description`] = group.description[language];
    values[`second.group.${group.slug}.intro`] = group.intro[language];
  }
  for (const tool of catalog.tools) {
    values[`second.${tool.id}.title`] = tool.title[language];
    values[`second.${tool.id}.desc`] = tool.description[language];
  }
  return values;
}

export const secondToolTranslations: Record<Language, Record<string, string>> = {
  ar: translationsFor('ar'),
  en: translationsFor('en'),
};
