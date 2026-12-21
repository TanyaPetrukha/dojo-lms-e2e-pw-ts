import { createCourseData } from "@factories/CourseFactory.factory";
import { createChapterData } from "@factories/ChapterFactory.factory";
import { createQuizData } from "@factories/ExerciseFactory.factory";

export const quizOptions = {
  wrong: "Львів",
  correct: "Київ",
  anotherWrong: "Одеса",
};

export const quizContent = {
  prompt: "Яке місто є столицею України?",
  options: [quizOptions.wrong, quizOptions.correct, quizOptions.anotherWrong],
  answer: 1,
};

export const quizMessages = {
  correct: "✓ Правильно!",
  wrong: "Відповідь неправильна. Спробуйте ще раз.",
};

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
export const newQuiz = () => createQuizData(quizContent);
