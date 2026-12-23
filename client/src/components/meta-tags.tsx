import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
}

const baseUrl = 'https://tools.iammo.dev';

function toCanonicalUrl(pathOrUrl: string) {
  try {
    const candidate = new URL(pathOrUrl, baseUrl);
    // Canonicals must remain on the verified site and should not include
    // transient query-string or hash state from the client-side app.
    if (candidate.origin !== baseUrl) return `${baseUrl}/`;
    return `${candidate.origin}${candidate.pathname || '/'}`;
  } catch {
    return `${baseUrl}/`;
  }
}

function toImageUrl(pathOrUrl: string) {
  try {
    return new URL(pathOrUrl, baseUrl).href;
  } catch {
    return '';
  }
}

export default function MetaTags({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website'
}: MetaTagsProps) {
  const { language } = useLanguage();

  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const fullUrl = toCanonicalUrl(url || currentPath);
  const fullImageUrl = image
    ? toImageUrl(image)
    : '';

  const defaultTitle = language === 'ar'
    ? 'BMO Tools - أدوات مجانية للذكاء الاصطناعي والمطورين'
    : 'BMO Tools - Free AI and Developer Tools';

  const defaultDescription = language === 'ar'
    ? 'أدوات BMO مجانية وعملية للذكاء الاصطناعي والمطورين والنصوص والصور وملفات PDF والحسابات، بالعربية والإنجليزية.'
    : 'Free practical AI, developer, text, image, PDF and calculator tools in Arabic and English.';

  const finalTitle = title || defaultTitle;
  const finalDescription = description || defaultDescription;
  const finalKeywords = keywords || (language === 'ar'
    ? 'BMO Tools, أدوات ذكاء اصطناعي, أدوات مطورين, JSON, MCP, أدوات مجانية, صور, PDF'
    : 'BMO Tools, free AI tools, developer tools, agent tools, JSON, MCP, image tools, PDF');

  useEffect(() => {
    document.title = finalTitle;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

    const updateMetaTag = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;

      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(property ? 'property' : 'name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMetaTag('description', finalDescription);
    updateMetaTag('keywords', finalKeywords);
    updateMetaTag('robots', 'index, follow');
    updateMetaTag('language', language === 'ar' ? 'Arabic' : 'English');

    updateMetaTag('og:title', finalTitle, true);
    updateMetaTag('og:description', finalDescription, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', fullUrl, true);
    updateMetaTag('og:locale', language === 'ar' ? 'ar_AR' : 'en_US', true);
    updateMetaTag('og:locale:alternate', language === 'ar' ? 'en_US' : 'ar_AR', true);
    updateMetaTag('og:site_name', 'BMO Tools', true);

    if (fullImageUrl) {
      updateMetaTag('og:image', fullImageUrl, true);
    } else {
      document.querySelector('meta[property="og:image"]')?.remove();
    }

    updateMetaTag('twitter:card', fullImageUrl ? 'summary_large_image' : 'summary');
    updateMetaTag('twitter:title', finalTitle);
    updateMetaTag('twitter:description', finalDescription);
    if (fullImageUrl) {
      updateMetaTag('twitter:image', fullImageUrl);
    } else {
      document.querySelector('meta[name="twitter:image"]')?.remove();
    }

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = fullUrl;
  }, [finalTitle, finalDescription, finalKeywords, fullUrl, fullImageUrl, type, language]);

  return null;
}
