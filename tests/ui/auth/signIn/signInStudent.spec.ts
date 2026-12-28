import { expect, test } from "@fixtures/fixtures";
import { invalidSignInParamTests, studentUser } from "./signIn.data";

test.describe("Sign in: user", () => {
  test(
    "SI-001 should sign in with valid credentials",
    { tag: ["@student", "@smoke"] },
    async ({ pages }) => {
      await test.step("Open sign in page", async () => {
        await pages.signInPage.openSignInPage();
      });

      await test.step("Sign in with valid credentials", async () => {
        await pages.signInPage.signIn(studentUser.email, studentUser.password);
      });

      await test.step("User is on dashboard", async () => {
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.dashboardPage.getGreetingByUserName(studentUser.name)).toBeVisible();
      });
    },
  );

  test.describe("Invalid credentials", () => {
    for (const { testId, suffix, getCredentials, errorMessage } of invalidSignInParamTests) {
      test(
        `SI-002.${testId} should show error ${suffix}`,
        { tag: ["@student", "@regression"] },
        async ({ pages }) => {
          const credentials = getCredentials(studentUser);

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
