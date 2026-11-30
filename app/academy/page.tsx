import type { Metadata } from 'next';
import { ORG_ID, SITE_URL, pageMetadata, safeJson } from '@/lib/site';
import { courses } from '@/lib/courses';
import { HubHero } from '@/components/academy/hub-hero';
import { AudienceTabs } from '@/components/academy/audience-tabs';
import { CourseGrid } from '@/components/academy/course-grid';
import { HubCTA } from '@/components/academy/hub-cta';

export const metadata: Metadata = pageMetadata({
  title: 'ErnestPath Academy — Free MERN & Freelance Marketing Courses',
  description:
    'Free, full roadmaps for MERN Stack and freelance digital marketing — with optional live classes, mentorship, and real project matching.',
  path: '/academy',
  absoluteTitle: true,
});

export default function AcademyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'ErnestPath Academy courses',
    itemListElement: courses.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Course',
        name: `${c.title} Course`,
        description: c.heroDescription,
        url: `${SITE_URL}/academy/${c.slug}`,
        provider: { '@id': ORG_ID },
      },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />
      <HubHero />
      <AudienceTabs />
      <CourseGrid />
      <HubCTA />
    </>
  );
}