import type { CurriculumLesson, LearningLesson } from '@/types/academy';

export const curriculumLesson: CurriculumLesson = {
  slug: "javascript-map",
  title: "Transform Data with map()",
  duration: "12 min",
  level: "Beginner",
  status: "available",
  objective: "Use map() to create a new array by transforming every item in an existing array.",
};

export const learningLesson: LearningLesson = {
    slug: 'javascript-map',
    title: 'Transform data with map()',
    module: 'JavaScript foundations',
    duration: '12 min',
    level: 'Beginner',
    objective: 'Use map() to create a new array by transforming every item in an existing array.',
    sections: [
      { id: 'problem', title: 'Start with a real problem', body: 'Imagine an online store needs to apply a 10% discount to every product price. You could calculate each price manually, but what happens when the store has 500 products? We need a repeatable transformation.' },
      { id: 'mental-model', title: 'See what map() does', body: 'Imagine each value entering a small transformation machine. The machine applies your instruction and sends a changed value into a brand-new array. The original array stays untouched.' },
      { id: 'syntax', title: 'Understand the syntax', body: 'map() calls your callback once for every item and collects each returned value into a new array. The callback must return the value you want in the new array.', example: 'const prices = [100, 200, 300];\n\nconst discounted = prices.map((price) => {\n  return price * 0.9;\n});\n\nconsole.log(discounted); // [90, 180, 270]' },
      { id: 'short-syntax', title: 'Make it shorter', body: 'When the callback contains one expression, an arrow function can return it implicitly. This is common in everyday JavaScript.', example: 'const prices = [100, 200, 300];\nconst discounted = prices.map(price => price * 0.9);\n\nconsole.log(discounted);' },
      { id: 'remember', title: 'Remember the important difference', body: 'map() returns a new array with the same number of items as the original. It does not automatically change the original array. If your callback does not return a value, the new array will contain undefined for those positions.' },
    ],
    starterCode: 'const prices = [100, 200, 300, 400];\n\nconst discountedPrices = prices.map((price) => {\n  return price * 0.9;\n});\n\nconsole.log("New prices:", discountedPrices);\nconsole.log("Original prices:", prices);',
    learningLoop: {
      explore: {
        scenario: 'An online store has 4 products priced at ₹100, ₹200, ₹300 and ₹400. The store is running a 10% discount. The team needs a discounted price for every product while keeping the original catalogue prices unchanged.',
        question: 'Which approach would you choose if the store had 10,000 products?',
        options: ['Calculate every price manually', 'Write a transformation that processes every price', 'Delete the original prices and replace them one by one'],
        bestOption: 1,
        feedback: ['Manual work becomes repetitive and error-prone as the catalogue grows.', 'A repeatable transformation scales to any number of prices and keeps the original list intact.', 'Replacing the source data makes it harder to compare original and discounted prices.'],
      },
      reason: {
        why: 'A transformation is useful when every item in a collection needs to become a corresponding new value. map() expresses that intention directly: take each item, run a callback, and collect the returned values into a new array.',
        whenToUse: ['When the output should have one result for every input item.', 'When converting raw API data into a shape your interface needs.', 'When formatting prices, names, dates or scores without changing the source array.'],
        tradeoffs: ['map() always creates a new array; for a very large dataset, consider memory cost.', 'Use filter() when you need fewer items, not transformed values.', 'Use forEach() for side effects when you do not need a returned array.', 'If the callback does not return a value, the new array contains undefined at that position.'],
      },
      notice: {
        input: ['100', '200', '300', '400'],
        output: ['90', '180', '270', '360'],
        explanation: 'Each input price is passed to the callback. The callback multiplies it by 0.9, and map() places that returned value at the matching position in a new array.',
      },
      experiment: {
        instruction: 'Change the discount multiplier or rewrite the callback. Predict the new array before running your code.',
        tasks: ['Change 0.9 to 0.8 to apply a 20% discount.', 'Return a formatted string such as "₹90" instead of a number.', 'Remove the return keyword but keep the braces. Observe the undefined values.'],
      },
      strengthen: {
        recallPrompt: 'Without looking above, what does map() return, and how many items will that new array contain?',
        retrievalPrompt: 'Write a one-line map() expression that doubles every number in [3, 5, 8]. Try it in the playground from memory.',
      },
      transfer: {
        scenario: 'A training institute stores student marks as numbers. Build a new array that converts each mark into a result label: 90 or above → "Excellent", 60–89 → "Good", 40–59 → "Pass", below 40 → "Needs support".',
        requirements: ['Start with the marks array [92, 76, 51, 33].', 'Use map() to create a new array of labels.', 'Do not modify the original marks array.', 'Log both arrays so you can compare them.'],
        successCriteria: ['The result has exactly four labels.', 'Each label matches its mark range.', 'The original marks remain [92, 76, 51, 33].', 'The solution uses map() and returns a value from the callback.'],
        hint: 'Inside map(), use a conditional expression or an if / else if / else chain. Remember: each callback call must return one label.',
        starterCode: 'const marks = [92, 76, 51, 33];\n\n// Convert each mark into a result label using map().\n// Keep the original marks array unchanged.\n',
      },
    },
    challenge: { prompt: 'You have [2, 4, 6]. Which expression creates a new array [4, 8, 12]?', options: ['numbers.map(n => n * 2)', 'numbers.filter(n => n * 2)', 'numbers.forEach(n => n * 2)'], answer: 0, explanation: 'map() transforms every item and returns a new array. filter() selects items based on a condition, while forEach() does not return a new array.' },
  };
