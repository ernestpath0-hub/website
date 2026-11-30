import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ORG_ID, SITE_URL, pageMetadata, safeJson } from '@/lib/site';
import { getCourseBySlug, getAllCourseSlugs } from '@/lib/courses';
import { CourseHero } from '@/components/academy/courses-hero';
import { CourseCurriculum } from '@/components/academy/course-curriculum';
import { EnrollLiveSection } from '@/components/academy/enroll-live';
import { CourseFAQ } from '@/components/academy/course-faq';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};

  return pageMetadata({
    title: course.title.length > 22 ? `${course.title} Course` : `${course.title} Course — Free Roadmap + Live Classes`,
    description: `${course.tagline} ${course.heroDescription} ${course.durationLabel}.`.slice(0, 158),
    path: `/academy/${course.slug}`,
  });
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) notFound();

  const courseSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        '@id': `${SITE_URL}/academy/${course.slug}#course`,
        name: `${course.title} Course`,
        description: course.heroDescription,
        url: `${SITE_URL}/academy/${course.slug}`,
        provider: { '@id': ORG_ID },
        inLanguage: 'en-IN',
        educationalLevel: 'Beginner',
        audience: { '@type': 'Audience', audienceType: course.audience.join(', ') },
        teaches: course.phases.map((p) => p.title),
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Online',
          inLanguage: 'en-IN',
        },
        // Add `offers` once real pricing replaces the placeholder in lib/courses.ts.
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Academy', item: `${SITE_URL}/academy` },
          { '@type': 'ListItem', position: 3, name: course.title, item: `${SITE_URL}/academy/${course.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(courseSchema) }} />
      <CourseHero course={course} />
      <CourseCurriculum course={course} />
      <EnrollLiveSection course={course} />
      <CourseFAQ course={course} />
    </>
  );
}

// This route is entirely driven by the shared `courses` list in lib/courses.ts —
// add a new course there and it appears here automatically, no new page needed.