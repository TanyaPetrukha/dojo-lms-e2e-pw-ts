import { createCourseData } from "@factories/CourseFactory.factory";
import { createChapterData } from "@factories/ChapterFactory.factory";

export const courseMessages = {
  saved: "Збережено",
};

export const newDraftCourse = () => createCourseData({ published: false });
export const newDraftChapter = () => createChapterData({ published: false });
export const newUpdatedChapter = () => createChapterData({ notes: "Updated by e2e test" });

export const newChaptersForReorder = () => [
  createChapterData({ title: "Chapter A", published: true }),
  createChapterData({ title: "Chapter B", published: true }),
  createChapterData({ title: "Chapter C", published: true }),
];
