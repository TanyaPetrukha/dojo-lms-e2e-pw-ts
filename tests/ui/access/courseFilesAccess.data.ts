import { createCourseData } from "@dataGenerator/CourseFactory";
import { createChapterData } from "@dataGenerator/ChapterFactory";

export const courseFileName = "sample.txt";
export const courseFilePath = `tests/ui/files/testFiles/${courseFileName}`;

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
