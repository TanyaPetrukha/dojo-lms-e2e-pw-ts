import { createCourseData } from "@factories/CourseFactory.factory";
import { createChapterData } from "@factories/ChapterFactory.factory";

export const homeworkTask = "Напишіть короткий висновок до розділу";

export const homeworkStatuses = {
  pending: "Очікує перевірки",
  revision: "Потрібне доопрацювання",
  accepted: "Зараховано",
};

export const homeworkMessages = {
  commentRequired: "Поясніть, що потрібно доопрацювати",
  accepted: "✓ Домашнє завдання зараховано",
};

export const homeworkAnswers = {
  first: "Перша версія домашньої роботи",
  second: "Друга версія домашньої роботи з висновком",
};

export const homeworkFeedback = {
  revision: "Додайте висновок",
  accepted: "Чудова робота",
};

export const submissionSummaryText = (studentName: string, chapterTitle: string, status: string) =>
  `${studentName} · ${chapterTitle} · ${status}`;

export const courseMessages = {
  saved: "Збережено",
};

export const completedChaptersText = (completed: number, total: number) =>
  `Завершено розділів: ${completed} / ${total}`;

export const newPublishedCourse = () => createCourseData({ published: true });
export const newHomeworkChapter = () => createChapterData({ homework: homeworkTask, published: true });
