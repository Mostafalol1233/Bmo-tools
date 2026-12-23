import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface SEOSchemaProps {
  // Kept for compatibility with existing page usage. Tool modals are not
  // standalone URLs, so this component intentionally emits no tool schema.
  type?: 'website' | 'tool';
  toolName?: string;
  toolDescription?: string;
  toolId?: string;
}

const siteUrl = 'https://tools.iammo.dev';

export default function SEOSchema({ type = 'website', toolName, toolDescription, toolId }: SEOSchemaProps) {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  useEffect(() => {
    document.head.querySelector('script[data-bmo-tool-schema]')?.remove();
  }, []);

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'BMO Tools',
    description: isArabic
      ? 'أدوات BMO مجانية وعملية للذكاء الاصطناعي والمطورين والنصوص والصور وملفات PDF والحسابات، بالعربية والإنجليزية.'
      : 'Free practical AI, developer, text, image, PDF and calculator tools in Arabic and English.',
    url: `${siteUrl}/`,
    inLanguage: ['ar', 'en'],
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BMO Tools',
    url: `${siteUrl}/`,
    description: isArabic
      ? 'منصة أدوات مجانية وعملية للذكاء الاصطناعي والمطورين، بالعربية والإنجليزية.'
      : 'A collection of free practical AI and developer tools in Arabic and English.',
  };

  const toolSchema = type === 'tool' && toolName && toolDescription && toolId ? {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: toolName,
    description: toolDescription,
    url: `${siteUrl}/tools/${toolId}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage: ['ar', 'en'],
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      {toolSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />}
    </>
  );
}
