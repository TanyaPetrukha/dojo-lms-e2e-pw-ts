import { createCourseData } from "@dataGenerator/CourseFactory";
import { createChapterData } from "@dataGenerator/ChapterFactory";

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
