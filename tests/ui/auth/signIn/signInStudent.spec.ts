import { expect, test } from "@fixtures/fixtures";
import { invalidSignInParamTests } from "./signIn.data";

test.describe("Sign in: user", () => {
  test(
    "SI-001 should sign in with valid credentials",
    { tag: ["@student", "@smoke"] },
    async ({ pages, registeredUser, consoleErrors }) => {
      await test.step("Open sign in page", async () => {
        await pages.signInPage.openSignInPage();
      });

      await test.step("Sign in with valid credentials", async () => {
        await pages.signInPage.signIn(registeredUser.email, registeredUser.password);
      });

      await test.step("User is on dashboard", async () => {
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.dashboardPage.getGreetingByUserName(registeredUser.name)).toBeVisible();
      });

      await test.step("No console errors during sign in", async () => {
        expect(consoleErrors, "Console errors found").toEqual([]);
      });
    },
  );

  test.describe("Invalid credentials", () => {
    for (const { testId, suffix, getCredentials, errorMessage } of invalidSignInParamTests) {
      test(
        `SI-002.${testId} should show error ${suffix}`,
        { tag: ["@student", "@regression"] },
        async ({ pages, registeredUser }) => {
          const credentials = getCredentials(registeredUser);

          await test.step("Open sign in page", async () => {
            await pages.signInPage.openSignInPage();
          });

          await test.step("Sign in with invalid credentials", async () => {
            await pages.signInPage.signIn(credentials.email, credentials.password);
          });

          await test.step("Should shown error message", async () => {
            await expect(pages.signInPage.locators.errorAlertLocator).toHaveText(errorMessage);
            await expect(pages.signInPage.locators.headingLocator).toBeVisible();
          });
        },
      );
    }
  });
});
