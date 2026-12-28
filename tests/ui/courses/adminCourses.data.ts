import { createCourseData } from "@dataGenerator/CourseFactory";

export const courseMessages = {
  saved: "Збережено",
  draftBadge: "Чернетка",
  publishedBadge: "Опубліковано",
};

export const newDraftCourse = () => createCourseData({ published: false });
export const newPublishedCourse = () => createCourseData({ published: true });
export const newUpdatedCourse = () => createCourseData({ description: "Updated by e2e test" });
