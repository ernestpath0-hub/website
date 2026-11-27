import type { MetadataRoute } from 'next';
import { getAllCourseSlugs } from '@/lib/courses';
import { getPublishedInsights } from '@/data/insights';
import { getAllPublishedLessonParams } from '@/data/academy/catalog';
import { SITE_URL } from '@/lib/site';

/**
 * lastModified must reflect real content changes, not the build time.
 * Update the date here whenever you materially change a page's content.
 */
const staticPages: { path: string; lastModified: string; priority: number }[] = [
  { path: '/', lastModified: '2026-11-20', priority: 1 },
  { path: '/services', lastModified: '2026-11-20', priority: 0.8 },
  { path: '/services/seo', lastModified: '2026-11-20', priority: 0.9 },
  { path: '/services/website-development', lastModified: '2026-11-20', priority: 0.9 },
  { path: '/services/ads', lastModified: '2026-11-20', priority: 0.9 },
  { path: '/tools/admission-score', lastModified: '2026-11-23', priority: 0.9 },
  { path: '/contact', lastModified: '2026-11-23', priority: 0.8 },
  { path: '/insights', lastModified: '2026-11-20', priority: 0.6 },
  { path: '/academy', lastModified: '2026-11-20', priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = staticPages.map(({ path, lastModified, priority }) => ({
    url: `${SITE_URL}${path === '/' ? '/' : path}`,
    lastModified,
    priority,
  }));

  const courses: MetadataRoute.Sitemap = getAllCourseSlugs().map((slug) => ({
    url: `${SITE_URL}/academy/${slug}`,
    priority: 0.6,
  }));

  // Only lessons with published teaching content get URLs (planned lessons 404).
  const lessons: MetadataRoute.Sitemap = getAllPublishedLessonParams().map(({ courseSlug, lessonSlug }) => ({
    url: `${SITE_URL}/academy/learn/${courseSlug}/${lessonSlug}`,
    priority: 0.5,
  }));

  const insights: MetadataRoute.Sitemap = getPublishedInsights().map((insight) => ({
    url: `${SITE_URL}/insights/${insight.slug}`,
    lastModified: insight.updatedAt ?? insight.publishedAt,
    priority: 0.7,
  }));

  return [...pages, ...insights, ...courses, ...lessons];
}
