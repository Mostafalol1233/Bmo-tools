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

export default function MetaTags({
  title,
  description,
  keywords,
  image,
  url = '/',
  type = 'website'
}: MetaTagsProps) {
  const { language } = useLanguage();

  const baseUrl = 'https://bmo-tools.vercel.app';
  const fullUrl = `${baseUrl}${url}`;
  const fullImageUrl = image ? (image.startsWith('http') ? image : `${baseUrl}${image}`) : '';

  const defaultTitle = language === 'ar' 
    ? 'BMO Tools - أدوات حسابية يومية مجانية'
    : 'BMO Tools - Daily Calculator Tools';

  const defaultDescription = language === 'ar'
    ? 'أدوات BMO المجانية: حاسبات يومية، محول وحدات، أدوات نصوص، وأدوات PDF لمعالجة الملفات محلياً في المتصفح.'
    : 'Free BMO Tools: everyday calculators, a unit converter, text utilities, and browser-based PDF tools that process files on your device.';

  const finalTitle = title || defaultTitle;
  const finalDescription = description || defaultDescription;
  const finalKeywords = keywords || (language === 'ar' 
    ? 'BMO Tools, أدوات مجانية, حاسبات, تحويل وحدات, حساب العمر, BMI, مولد كلمات مرور, حاسبة ضريبة, PDF, دمج PDF, تدوير صفحات'
    : 'BMO Tools, free calculators, unit converter, age calculator, BMI, password generator, tax calculator, PDF merge, PDF page tools');

  useEffect(() => {
    // Update document title
    document.title = finalTitle;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    updateMetaTag('description', finalDescription);
    updateMetaTag('keywords', finalKeywords);
    updateMetaTag('robots', 'index, follow');
    updateMetaTag('language', language === 'ar' ? 'Arabic' : 'English');

    // Open Graph tags
    updateMetaTag('og:title', finalTitle, true);
    updateMetaTag('og:description', finalDescription, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', fullUrl, true);
    if (fullImageUrl) {
      updateMetaTag('og:image', fullImageUrl, true);
    } else {
      document.querySelector('meta[property="og:image"]')?.remove();
    }
    updateMetaTag('og:locale', language === 'ar' ? 'ar_AR' : 'en_US', true);
    updateMetaTag('og:site_name', language === 'ar' ? 'أدوات BMO' : 'BMO Tools', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', fullImageUrl ? 'summary_large_image' : 'summary');
    updateMetaTag('twitter:title', finalTitle);
    updateMetaTag('twitter:description', finalDescription);
    if (fullImageUrl) {
      updateMetaTag('twitter:image', fullImageUrl);
    } else {
      document.querySelector('meta[name="twitter:image"]')?.remove();
    }

    // Update canonical link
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
