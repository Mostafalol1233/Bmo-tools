import { useLanguage } from '@/contexts/LanguageContext';

interface SEOSchemaProps {
  type?: 'website' | 'tool';
  toolName?: string;
  toolDescription?: string;
}

const siteUrl = 'https://bmo-tools.vercel.app';

export default function SEOSchema({ type = 'website', toolName, toolDescription }: SEOSchemaProps) {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const toolUrl = toolName ? `${siteUrl}/tools/${toolName.toLowerCase().replace(/\s+/g, '-')}` : siteUrl;

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: isArabic ? 'أدوات BMO' : 'BMO Tools',
    description: isArabic
      ? 'أدوات BMO المجانية للحسابات اليومية والنصوص والتواريخ وملفات PDF؛ تتم معالجة ملفات PDF داخل المتصفح على جهازك.'
      : 'Free BMO tools for everyday calculations, text, dates, and PDF tasks; PDF files are processed locally in your browser.',
    url: siteUrl,
    inLanguage: language,
    author: { '@type': 'Organization', name: 'BMO Tools' },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BMO Tools',
    url: siteUrl,
    description: isArabic
      ? 'منصة أدوات مجانية للحسابات والنصوص والتواريخ وملفات PDF، بالعربية والإنجليزية.'
      : 'Free Arabic and English tools for calculations, text, dates, and PDF files.',
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['Arabic', 'English'],
    },
  };

  const toolSchema = toolName ? {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: toolName,
    description: toolDescription,
    url: toolUrl,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web Browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Organization', name: 'BMO Tools' },
  } : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isArabic ? 'الرئيسية' : 'Home',
        item: siteUrl,
      },
      ...(toolName ? [{
        '@type': 'ListItem',
        position: 2,
        name: toolName,
        item: toolUrl,
      }] : []),
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: isArabic ? 'كيف تعمل أدوات PDF؟' : 'How do the PDF tools work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: isArabic
            ? 'تتم معالجة ملفات PDF والصور داخل المتصفح على جهازك؛ لا تُرفع الملفات إلى خادم بواسطة أداة PDF.'
            : 'PDF and image files are processed in your browser on your device; the PDF toolkit does not upload them to a server.',
        },
      },
      {
        '@type': 'Question',
        name: isArabic ? 'هل الأدوات مجانية؟' : 'Are the tools free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: isArabic
            ? 'نعم، الأدوات مجانية للاستخدام. تتم عمليات PDF محلياً من دون رسوم خدمة أو حد يومي مفروض من الخادم.'
            : 'Yes, the tools are free to use. PDF tasks run locally without service fees or server-enforced daily limits.',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {type === 'website' && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {toolSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />}
    </>
  );
}
