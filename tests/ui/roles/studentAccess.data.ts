import { randomUUID } from "node:crypto";
import { createCourseData } from "@factories/CourseFactory.factory";

export const accessMessages = {
  adminRequired: "Потрібні права адміністратора",
};

export const newDraftCourse = () => createCourseData({ published: false });
export const newUnknownCourseId = () => randomUUID();
