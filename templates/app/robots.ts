import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hypemarc.com';

// AI search bots (citations in ChatGPT search, Claude, Perplexity) are allowed by the '*' rule.
// Blocking AI *training* bots is a separate business decision — uncomment to opt out of training
// without leaving AI search results. Bot names: see docs/GEO_GUIDE.md §5 "AI crawlers".
const TRAINING_BOTS_BLOCKED: string[] = [
  // 'GPTBot',
  // 'ClaudeBot',
  // 'CCBot',
  // 'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      ...TRAINING_BOTS_BLOCKED.map((userAgent) => ({ userAgent, disallow: '/' })),
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
