import type { CurriculumLesson, LearningLesson } from '@/types/academy';

export const curriculumLesson: CurriculumLesson = {
  slug: "javascript-filter",
  title: "Select Data with filter()",
  duration: "10 min",
  level: "Beginner",
  status: "available",
  objective: "Use filter() to keep only the items that pass a condition.",
};

export const learningLesson: LearningLesson = {
    slug: 'javascript-filter',
    title: 'Select data with filter()',
    module: 'JavaScript foundations',
    duration: '10 min',
    level: 'Beginner',
    objective: 'Use filter() to keep only the items that pass a condition.',
    sections: [
      { id: 'problem', title: 'Start with a real problem', body: 'A course dashboard has marks for every learner, but you want to display only learners who passed. You do not want to change their marks; you want a smaller list containing only matching records.' },
      { id: 'mental-model', title: 'Think of a selection gate', body: 'Each item reaches a gate. If the condition is true, the item passes into the result. If it is false, the item is left out.' },
      { id: 'syntax', title: 'Use filter()', body: 'filter() returns a new array containing only the items for which your callback returns true.', example: 'const marks = [35, 82, 48, 91, 27];\nconst passed = marks.filter(mark => mark >= 40);\n\nconsole.log(passed); // [82, 48, 91]' },
      { id: 'remember', title: 'Map or filter?', body: 'Use map() when every item needs to become a new value. Use filter() when you want to keep or remove items based on a condition.' },
    ],
    starterCode: 'const marks = [35, 82, 48, 91, 27];\n\nconst passed = marks.filter(mark => mark >= 40);\n\nconsole.log("Passed:", passed);',
    challenge: { prompt: 'Which method should you use to keep only products priced below ₹500?', options: ['map()', 'filter()', 'join()'], answer: 1, explanation: 'filter() keeps items that satisfy a condition. Here, the condition is price < 500.' },
  };
