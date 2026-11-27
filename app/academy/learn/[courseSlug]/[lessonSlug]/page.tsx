import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonPlayer } from '@/components/academy/learning/lesson-player';
import { getAcademyLesson, getAllPublishedLessonParams } from '@/data/academy/catalog';
import { getAcademyCurriculum } from '@/data/academy/curricula';
import { getCourseBySlug } from '@/lib/courses';
import { ORG_ID, SITE_URL, pageMetadata, safeJson } from '@/lib/site';

interface Props { params: Promise<{ courseSlug: string; lessonSlug: string }> }

// Only lessons with published content get pages; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPublishedLessonParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const lesson = getAcademyLesson(courseSlug, lessonSlug);
  if (!lesson) return {};
  const course = getCourseBySlug(courseSlug);
  return pageMetadata({
    title: `${lesson.title} — Interactive ${course?.title ?? ''} Lesson`.replace('  ', ' '),
    description: `${lesson.objective} Learn by doing: worked example, live code playground and a recall challenge.`.slice(0, 158),
    path: `/academy/learn/${courseSlug}/${lessonSlug}`,
    type: 'article',
  });
}

export default async function LearningLessonPage({ params }: Props) {
  const { courseSlug, lessonSlug } = await params;
  const curriculum = getAcademyCurriculum(courseSlug);
  const lesson = getAcademyLesson(courseSlug, lessonSlug);
  if (!curriculum || !lesson) notFound();
  const course = getCourseBySlug(courseSlug);
  const courseTitle = course?.title ?? curriculum.title;
  const url = `${SITE_URL}/academy/learn/${courseSlug}/${lessonSlug}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        '@id': `${url}#lesson`,
        name: lesson.title,
        description: lesson.objective,
        url,
        learningResourceType: 'Interactive lesson',
        educationalLevel: lesson.level,
        timeRequired: lesson.duration,
        inLanguage: 'en-IN',
        isAccessibleForFree: true,
        provider: { '@id': ORG_ID },
        isPartOf: { '@type': 'Course', name: `${courseTitle} Course`, url: `${SITE_URL}/academy/${courseSlug}` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Academy', item: `${SITE_URL}/academy` },
          { '@type': 'ListItem', position: 2, name: courseTitle, item: `${SITE_URL}/academy/${courseSlug}` },
          { '@type': 'ListItem', position: 3, name: lesson.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />
      <LessonPlayer lesson={lesson} courseSlug={courseSlug} courseTitle={courseTitle} curriculum={curriculum} />
    </>
  );
}
