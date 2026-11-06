/** Shared contracts for the Academy learning engine and course curriculum. */
export interface LessonSection {
  id: string;
  title: string;
  body: string;
  example?: string;
}

export interface LearningLoopContent {
  explore: { scenario: string; question: string; options: string[]; bestOption: number; feedback: string[] };
  reason: { why: string; whenToUse: string[]; tradeoffs: string[] };
  notice: { input: string[]; output: string[]; explanation: string };
  experiment: { instruction: string; tasks: string[] };
  strengthen: { recallPrompt: string; retrievalPrompt: string };
  transfer: { scenario: string; requirements: string[]; successCriteria: string[]; hint: string; starterCode: string };
}

export interface LearningLesson {
  slug: string;
  title: string;
  module: string;
  duration: string;
  level: string;
  objective: string;
  sections: LessonSection[];
  starterCode: string;
  learningLoop?: LearningLoopContent;
  challenge: { prompt: string; options: string[]; answer: number; explanation: string };
}

export type CurriculumLessonStatus = 'available' | 'planned';

export interface CurriculumLesson {
  slug: string;
  title: string;
  duration: string;
  level: string;
  status: CurriculumLessonStatus;
  objective?: string;
}

export interface CurriculumModule {
  slug: string;
  title: string;
  description: string;
  lessons: CurriculumLesson[];
}

export interface CourseCurriculum {
  courseSlug: string;
  title: string;
  description: string;
  modules: CurriculumModule[];
}
