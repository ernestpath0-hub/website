import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonPlayer } from '@/components/academy/learning/lesson-player';
import { getAcademyLesson, getAllPublishedLessonParams } from '@/data/academy/catalog';
import { getAcademyCurriculum } from '@/data/academy/curricula';
import { getCourseBySlug } from '@/lib/courses';

interface Props { params: Promise<{ courseSlug: string; lessonSlug: string }> }

export function generateStaticParams() {
  return getAllPublishedLessonParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const lesson = getAcademyLesson(courseSlug, lessonSlug);
  return lesson ? { title: `${lesson.title} — Interactive Lesson`, description: lesson.objective } : {};
}

export default async function LearningLessonPage({ params }: Props) {
  const { courseSlug, lessonSlug } = await params;
  const curriculum = getAcademyCurriculum(courseSlug);
  const lesson = getAcademyLesson(courseSlug, lessonSlug);
  if (!curriculum || !lesson) notFound();
  const course = getCourseBySlug(courseSlug);
  return <LessonPlayer lesson={lesson} courseSlug={courseSlug} courseTitle={course?.title ?? curriculum.title} curriculum={curriculum} />;
}
