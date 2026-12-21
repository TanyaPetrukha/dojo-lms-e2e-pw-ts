import type { UserData } from "@interfaces/UserInterface.interface";

// Created by the app's seed script (../dojo.lms.lite/scripts/seed.ts) on every e2e server start
export const defaultUsers: {
  admin: UserData;
  student: UserData;
} = {
  admin: {
    name: "Адміністратор",
    email: process.env.ADMIN_EMAIL!,
    password: process.env.ADMIN_PASSWORD!,
  },
  student: {
    name: "Студент",
    email: process.env.STUDENT_EMAIL!,
    password: process.env.STUDENT_PASSWORD!,
  },
};
