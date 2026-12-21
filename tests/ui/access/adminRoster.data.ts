import { createCourseData } from "@factories/CourseFactory.factory";
import { createChapterData } from "@factories/ChapterFactory.factory";
import { createUniqueId } from "@factories/UniqueIdFactory.factory";
import { defaultUsers } from "@fixtures/users.data";

export const courseMessages = {
  saved: "Збережено",
};

export const accessMessages = {
  userNotFound: "Користувача з таким email не знайдено",
  participantsHeading: (count: number) => `Учасники (${count})`,
};

export const studentUser = defaultUsers.student;

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
export const newUnknownEmail = () => `unknown.${createUniqueId()}@dojo.test`;
