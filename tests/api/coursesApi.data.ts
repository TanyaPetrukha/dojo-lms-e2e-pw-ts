import { createCourseData } from "@dataGenerator/CourseFactory";

export const courseMessages = {
  courseNotFound: "Курс не знайдено",
  signInRequired: "Увійдіть до облікового запису",
  invalidOrigin: "Неприпустиме джерело запиту",
};

export const foreignOrigin = "http://foreign.test";

export const newDraftCourse = () => createCourseData({ published: false });
export const newPublishedCourse = () => createCourseData({ published: true });
