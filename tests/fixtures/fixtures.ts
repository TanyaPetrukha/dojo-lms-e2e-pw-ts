import { test as base, expect, request as apiRequest } from "@playwright/test";
import { APIClient } from "@controllers/APIClient";
import type { UserData } from "@interfaces/UserInterface.interface";
import { PageManager } from "@pages/PageManager";
import { getValidSession, retryWhileServerBusy } from "./sessionHelper";
import { createUser } from "@factories/UserFactory.factory";
import { defaultUsers } from "./users.data";
import { checkPageConsoleError } from "@utils/console/checkPageConsoleError";
import { type ConsoleErrorRule, knownConsoleErrors } from "@utils/console/knownConsoleErrors";

type Options = {
  userRole: "guest" | "existingStudent" | "newStudent" | "admin";
  ignoredConsoleErrors: ConsoleErrorRule[];
};

type Fixtures = {
  adminSession: string;
  pages: PageManager;
  newUser: UserData;
  registeredUser: UserData;
  currentUser: UserData;
  adminPages: PageManager;
  apiClient: APIClient;
  adminApiClient: APIClient;
  consoleErrors: string[];
};

const test = base.extend<Options & Fixtures>({
  userRole: ["guest", { option: true }],
  ignoredConsoleErrors: [[], { option: true }],

  // Collects console.error and uncaught page errors of the test page; the test asserts on the list
  consoleErrors: async ({ page, ignoredConsoleErrors }, use, testInfo) => {
    const errors: string[] = [];
    const stopTracking = checkPageConsoleError(page, errors, [
      ...knownConsoleErrors,
      ...ignoredConsoleErrors,
    ]);

    await use(errors);
    stopTracking();

    if (errors.length > 0) {
      await testInfo.attach("console-errors.txt", {
        body: errors.join("\n\n"),
        contentType: "text/plain",
      });
    }
  },

  adminSession: async ({}, use) => {
    await use(await getValidSession("admin"));
  },

  // Backend rejects requests without an Origin header matching the app URL
  request: async ({ baseURL, userRole, newUser }, use) => {
    let storageState: string | undefined;
    if (userRole === "admin") storageState = await getValidSession("admin");
    if (userRole === "existingStudent") storageState = await getValidSession("student");

    const apiContext = await apiRequest.newContext({
      baseURL,
      extraHTTPHeaders: { origin: baseURL! },
      storageState,
    });

    if (userRole === "newStudent") {
      const authClient = new APIClient(apiContext).auth;
      const response = await retryWhileServerBusy(() => authClient.signUp(newUser));
      await expect(response, "Sign up as newStudent failed").toBeOK();
    }

    await use(apiContext);
    await apiContext.dispose();
  },

  storageState: async ({ userRole, request }, use) => {
    await use(userRole === "guest" ? undefined : await request.storageState());
  },

  pages: async ({ page }, use) => {
    const pages = new PageManager(page);
    await use(pages);
  },

  apiClient: async ({ request }, use) => {
    await use(new APIClient(request));
  },

  // Separate API context always signed in as admin, independent of userRole
  adminApiClient: async ({ baseURL, adminSession }, use) => {
    const apiContext = await apiRequest.newContext({
      baseURL,
      extraHTTPHeaders: { origin: baseURL! },
      storageState: adminSession,
    });
    await use(new APIClient(apiContext));
    await apiContext.dispose();
  },

  // Second browser context signed in as admin, for tests where student and admin act together
  adminPages: async ({ browser, baseURL, adminSession }, use) => {
    const adminContext = await browser.newContext({
      baseURL,
      storageState: adminSession,
    });
    const adminPages = new PageManager(await adminContext.newPage());
    await use(adminPages);
    await adminContext.close();
  },

  newUser: async ({}, use) => {
    await use(createUser());
  },

  registeredUser: async ({ apiClient, newUser }, use) => {
    const response = await retryWhileServerBusy(() => apiClient.auth.signUp(newUser));
    await expect(response, "Sign up via API failed").toBeOK();
    await use(newUser);
  },

  // Returns the user data according to userRole:
  // guest — not logged in, existingStudent — seeded student from .env,
  // newStudent — fresh user signed up per test, admin — seeded admin from .env
  currentUser: async ({ userRole, newUser }, use) => {
    if (userRole === "guest") {
      await use(newUser);
      return;
    }

    const usersByRole = {
      existingStudent: defaultUsers.student,
      newStudent: newUser,
      admin: defaultUsers.admin,
    };

    await use(usersByRole[userRole]);
  },
});

export { test, expect };
