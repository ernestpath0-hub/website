import type { CurriculumLesson, LearningLesson } from '@/types/academy';

export const curriculumLesson: CurriculumLesson = {
  slug: "javascript-arrays",
  title: "JavaScript Arrays",
  duration: "8 min",
  level: "Beginner",
  status: "available",
  objective: "Understand why arrays exist and how to store, access, and update a group of values.",
};

export const learningLesson: LearningLesson = {
    slug: 'javascript-arrays',
    title: 'JavaScript Arrays',
    module: 'JavaScript foundations',
    duration: '8 min',
    level: 'Beginner',
    objective: 'Understand why arrays exist and how to store, access, and update a group of values.',
    sections: [
      { id: 'problem', title: 'Start with a problem', body: 'Imagine an institute has to store the names of 30 students. Creating student1, student2, student3 and so on quickly becomes difficult to manage. An array gives those related values one shared container.' },
      { id: 'mental-model', title: 'Build a mental picture', body: 'Think of an array as a row of labelled boxes. Every box has a position called an index. JavaScript starts counting those positions from zero.' },
      { id: 'syntax', title: 'Create and read an array', body: 'Use square brackets to create an array. Read an item by writing its index inside square brackets.', example: "const students = ['Asha', 'Ravi', 'Meera'];\n\nconsole.log(students[0]); // Asha\nconsole.log(students[2]); // Meera" },
      { id: 'change', title: 'Change an item', body: 'Arrays can be updated after creation. Assign a new value to the index you want to change.', example: "const students = ['Asha', 'Ravi', 'Meera'];\nstudents[1] = 'Kiran';\n\nconsole.log(students);" },
    ],
    starterCode: "const students = ['Asha', 'Ravi', 'Meera'];\n\nconsole.log(students[0]);\nconsole.log(students.length);",
    challenge: { prompt: 'What is the index of the first item in a JavaScript array?', options: ['1', '0', '-1'], answer: 1, explanation: 'JavaScript arrays are zero-indexed. The first item is at index 0, the second at index 1, and so on.' },
  };
