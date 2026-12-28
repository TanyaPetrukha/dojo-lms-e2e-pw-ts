import { expect, test as base } from "@playwright/test";
import { AuthController } from "@api/AuthController";
import type { UserData } from "@interfaces/UserInterface";
import { createUserData } from "@dataGenerator/UserFactory";
import { defaultUsers } from "@dataGenerator/defaultUsers";
import { SessionHelper } from "./SessionHelper";

type Options = {
  userRole: "guest" | "existingStudent" | "admin";
};

type Fixtures = {
  authFile: string | undefined;
  newStudent: UserData;
};

export const test = base.extend<Options & Fixtures>({
  userRole: ["guest", { option: true }],

  authFile: async ({ userRole }, use) => {
    if (userRole === "guest") {
      await use(undefined);
      return;
    }

    const user = userRole === "admin" ? defaultUsers.admin : defaultUsers.student;
    const authFile = await SessionHelper.getAuthFile(user);
    await use(authFile);
  },

  storageState: async ({ authFile }, use) => {
    await use(authFile);
  },

  newStudent: async ({ request, context }, use) => {
    const newStudent = createUserData();
    const authController = new AuthController(request);

    const response = await authController.signUp(newStudent);
    await expect(response, "Sign up via API failed").toBeOK();

    const newStudentSession = await request.storageState();
    await context.addCookies(newStudentSession.cookies);

    await use(newStudent);
  },
});
