import type { AttachmentFile } from "@interfaces/AttachmentInterface.interface";
import { createCourseData } from "@factories/CourseFactory.factory";
import { createChapterData } from "@factories/ChapterFactory.factory";

export const accessMessages = {
  enrollRequired: "Спочатку запишіться на курс",
};

export const courseFile: AttachmentFile = {
  name: "access-notes.txt",
  mimeType: "text/plain",
  content: Buffer.from("Course file for enrolled students"),
};

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
