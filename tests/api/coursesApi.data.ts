import { createCourseData } from "@factories/CourseFactory.factory";

export const courseMessages = {
  courseNotFound: "Курс не знайдено",
  signInRequired: "Увійдіть до облікового запису",
  invalidOrigin: "Неприпустиме джерело запиту",
};

export const newDraftCourse = () => createCourseData({ published: false });
export const newPublishedCourse = () => createCourseData({ published: true });
