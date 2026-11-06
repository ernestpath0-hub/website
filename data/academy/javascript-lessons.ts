// Backward-compatible exports. Course-specific lesson content lives in
// data/academy/courses/<courseSlug>/lessons/<module>/<lessonSlug>.ts.
export { javascriptLessons, getJavaScriptLesson } from './lessons/javascript';
export type { LearningLesson, LessonSection, LearningLoopContent } from '@/types/academy';
