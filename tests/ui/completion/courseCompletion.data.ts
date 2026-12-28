import { createCourseData } from "@dataGenerator/CourseFactory";
import { createChapterData } from "@dataGenerator/ChapterFactory";
import { createQuizData } from "@dataGenerator/ExerciseFactory";
import { defaultUsers } from "@dataGenerator/defaultUsers";

export const studentUser = defaultUsers.student;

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

export const homeworkTask = "Опишіть, що ви вивчили";

export const homeworkAnswer = "Моя домашня робота";

export const homeworkStatuses = {
  accepted: "Зараховано",
};

export const courseProgressBadges = {
  inProgress: "У процесі",
  completed: "Завершено",
};

export const completedChaptersText = (completed: number, total: number) =>
  `Завершено розділів: ${completed} / ${total}`;

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
export const newDraftChapter = () => createChapterData({ published: false });
export const newHomeworkChapter = () => createChapterData({ homework: homeworkTask, published: true });
export const newQuiz = () => createQuizData(quizContent);
