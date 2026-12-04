import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';

const DISALLOWED = ['/api/', '/admin/', '/private/', '/temp/', '/draft/'];

/**
 * Explicit AI & search crawler policy for AEO / GEO visibility.
 * Ensures ChatGPT, Claude, Perplexity, Gemini, Apple Intelligence, and major
 * search engines can index every public page and llms.txt cleanly.
 */
const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'cohere-ai',
  'Applebot-Extended',
  'Amazonbot',
  'meta-externalagent',
  'meta-externalfetcher',
  'YouBot',
  'Diffbot',
  'CCBot',
  'Bytespider',
] as const;

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: DISALLOWED,
      })),
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
