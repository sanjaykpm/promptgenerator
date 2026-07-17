import { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://promptgenerator.ai';

export default function sitemap(): MetadataRoute.Sitemap {
  const categories = [
    'programming',
    'marketing',
    'seo',
    'writing',
    'business',
    'education',
    'research',
    'ai-agents',
    'image-prompts',
    'video-prompts',
    'resume',
    'interview',
  ];

  const staticPages = [
    '',
    '/library',
    '/generator',
    '/optimizer',
    '/leaderboard',
    '/pricing',
    '/blog',
    '/sign-in',
    '/sign-up',
  ];

  return [
    // Static pages
    ...staticPages.map((path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.8,
    })),
    // Category pages
    ...categories.map((category) => ({
      url: `${BASE_URL}/library/${category}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.7,
    })),
  ];
}
