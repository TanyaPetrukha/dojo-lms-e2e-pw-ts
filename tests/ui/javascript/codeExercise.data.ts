import { createCourseData } from "@factories/CourseFactory.factory";
import { createChapterData } from "@factories/ChapterFactory.factory";
import { createCodeExerciseData } from "@factories/ExerciseFactory.factory";

export const codeSolutions = {
  starter: "function solve(a, b) {\n  return 0;\n}",
  correct: "function solve(a, b) {\n  return a + b;\n}",
  wrong: "function solve(a, b) {\n  return a - b;\n}",
  syntaxError: "function solve(a, b) {\n  return a + ;\n}",
  infiniteLoop: "function solve(a, b) {\n  while (true) {}\n}",
  withoutSolve: "function sum(a, b) {\n  return a + b;\n}",
  runtimeError: 'function solve(a, b) {\n  throw new Error("Solve failed");\n}',
};

export const codeExerciseContent = {
  prompt: "Поверніть суму чисел a і b",
  starter: codeSolutions.starter,
  tests: [
    { input: [2, 3], expected: 5 },
    { input: [-1, 1], expected: 0 },
  ],
};

export const codeMessages = {
  allTestsPassed: "✓ Тест 1 ✓ Тест 2",
  // Result of codeSolutions.wrong for input [2, 3]
  firstTestFailed: "✗ Тест 1: очікується 5, отримано -1",
  // Chromium wording of the SyntaxError
  syntaxError: "Unexpected token",
  timeout: "Час виконання перевищено (5 секунд)",
  solveRequired: "Оголосіть функцію solve",
  runtimeError: "Solve failed",
};

// Runner stops the code after 5 s, the UI shows the error a bit later
export const codeTimeoutMs = 10_000;

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
export const newCodeExercise = () => createCodeExerciseData(codeExerciseContent);
