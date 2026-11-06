import type { CourseCurriculum } from '@/types/academy';
import { mernStackCurriculum } from '../courses/mern-stack/curriculum';
import { digitalMarketingCurriculum } from '../courses/digital-marketing-freelance/curriculum';

/** Shared curriculum registry. Course-specific lesson data lives under data/academy/courses/<courseSlug>. */
export const academyCurricula: CourseCurriculum[] = [mernStackCurriculum, digitalMarketingCurriculum];

export function getAcademyCurriculum(courseSlug: string): CourseCurriculum | undefined {
  return academyCurricula.find((course) => course.courseSlug === courseSlug);
}
