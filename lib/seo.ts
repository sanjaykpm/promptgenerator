import { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://promptgenerator.app';

export const siteConfig = {
  name: 'PromptGenerator',
  description: 'AI-powered prompt generation and optimization platform. Create, optimize, and discover high-quality prompts for ChatGPT, Claude, Gemini, and more.',
  url: BASE_URL,
  ogImage: `${BASE_URL}/og-image.png`,
  links: {
    twitter: 'https://twitter.com/promptgenerator',
    github: 'https://github.com/promptgenerator',
  },
  creator: 'PromptGenerator Team',
};

interface PageMetadata {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}

export function generatePageMetadata({
  title,
  description,
  image,
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
}: PageMetadata): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const fullUrl = url ? `${BASE_URL}${url}` : BASE_URL;
  const ogImage = image || siteConfig.ogImage;

  return {
    title: fullTitle,
    description,
    openGraph: {
      type,
      title: fullTitle,
      description,
      url: fullUrl,
      siteName: siteConfig.name,
      images: [{ url: ogImage }],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(author && { authors: [author] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: fullUrl,
    },
  };
}

// JSON-LD structured data generators
export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/library?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    sameAs: [
      siteConfig.links.twitter,
      siteConfig.links.github,
    ],
  };
}

export function generatePromptSchema(prompt: {
  id: string;
  title: string;
  description?: string;
  category: string;
  difficulty: string;
  rating: number;
  author: string;
  createdAt: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: prompt.title,
    description: prompt.description,
    author: {
      '@type': 'Person',
      name: prompt.author,
    },
    datePublished: prompt.createdAt,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: prompt.rating,
      bestRating: '5',
      worstRating: '1',
    },
    about: {
      '@type': 'Thing',
      name: prompt.category,
    },
    proficiencyLevel: prompt.difficulty,
  };
}

export function generateBlogPostSchema(post: {
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  modifiedAt?: string;
  image?: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt || post.publishedAt,
    image: post.image || siteConfig.ogImage,
    url: `${siteConfig.url}${post.url}`,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/logo.png`,
      },
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// Keywords for different pages
export const pageKeywords = {
  home: [
    'AI prompt generator',
    'prompt engineering',
    'ChatGPT prompts',
    'Claude prompts',
    'prompt optimization',
    'AI writing tools',
    'prompt library',
    'free AI prompts',
  ],
  generator: [
    'AI prompt generator',
    'prompt creator',
    'generate prompts',
    'prompt builder',
    'AI writing assistant',
    'prompt engineering tool',
  ],
  optimizer: [
    'prompt optimizer',
    'improve prompts',
    'prompt enhancement',
    'AI prompt improvement',
    'prompt quality',
  ],
  library: [
    'prompt library',
    'AI prompts database',
    'community prompts',
    'prompt examples',
    'prompt templates',
    'free AI prompts',
  ],
  blog: [
    'AI prompt tutorials',
    'prompt engineering guide',
    'AI writing tips',
    'prompt best practices',
    'machine learning prompts',
  ],
};
