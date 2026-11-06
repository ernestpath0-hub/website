import { learningLessons } from '../../courses/mern-stack';

export const javascriptLessons = learningLessons;
export function getJavaScriptLesson(slug: string) {
  return javascriptLessons.find((lesson) => lesson.slug === slug);
}
