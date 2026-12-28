import { createCourseData } from "@dataGenerator/CourseFactory";
import { createChapterData } from "@dataGenerator/ChapterFactory";
import { createUniqueId } from "@dataGenerator/UniqueIdFactory";
import { defaultUsers } from "@dataGenerator/defaultUsers";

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
