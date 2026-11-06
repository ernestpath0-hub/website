import type { CurriculumLesson, LearningLesson } from '@/types/academy';
import { academyCurricula, getAcademyCurriculum } from './curricula';
import { learningLessons as mernLearningLessons } from './courses/mern-stack';
import { learningLessons as digitalMarketingLearningLessons } from './courses/digital-marketing-freelance';

/** Shared lookup layer. The lesson player and route are course-agnostic. */
const lessonContentByCourse: Record<string, LearningLesson[]> = {
  'mern-stack': mernLearningLessons,
  'digital-marketing-freelance': digitalMarketingLearningLessons,
};

export function getPublishedLessons(courseSlug: string): LearningLesson[] {
  const curriculum = getAcademyCurriculum(courseSlug);
  const content = lessonContentByCourse[courseSlug] ?? [];
  if (!curriculum) return [];
  const contentBySlug = new Map(content.map((lesson) => [lesson.slug, lesson]));
  return curriculum.modules.flatMap((module) => module.lessons)
    .filter((lesson) => lesson.status === 'available')
    .map((lesson) => contentBySlug.get(lesson.slug))
    .filter((lesson): lesson is LearningLesson => Boolean(lesson));
}

export function getCurriculumLesson(courseSlug: string, lessonSlug: string): CurriculumLesson | undefined {
  return getAcademyCurriculum(courseSlug)?.modules.flatMap((module) => module.lessons).find((lesson) => lesson.slug === lessonSlug);
}

export function getAcademyLesson(courseSlug: string, lessonSlug: string): LearningLesson | undefined {
  const curriculumLesson = getCurriculumLesson(courseSlug, lessonSlug);
  if (!curriculumLesson || curriculumLesson.status !== 'available') return undefined;
  return lessonContentByCourse[courseSlug]?.find((lesson) => lesson.slug === lessonSlug);
}

export function getAllPublishedLessonParams(): { courseSlug: string; lessonSlug: string }[] {
  return academyCurricula.flatMap((course) => getPublishedLessons(course.courseSlug).map((lesson) => ({ courseSlug: course.courseSlug, lessonSlug: lesson.slug })));
}
