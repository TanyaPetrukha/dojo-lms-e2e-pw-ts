import { expect, test } from "@fixtures/fixtures";
import { invalidSignUpParamTests, newStudentData, validUser } from "./signUp.data";

test.describe("Sign up", () => {
  test.beforeEach(async ({ pages }) => {
    await test.step("Open sign up page", async () => {
      await pages.signUpPage.openSignUpPage();
    });
  });

  test(
    "SU-001 should register a new user with valid data",
    { tag: ["@guest", "@smoke"] },
    async ({ pages }) => {
      const newUser = newStudentData();

      await test.step("Submit sign up form with valid data", async () => {
        await pages.signUpPage.signUp(newUser.name, newUser.email, newUser.password);
      });

      await test.step("User is redirected to dashboard", async () => {
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.dashboardPage.getGreetingByUserName(newUser.name)).toBeVisible();
        await expect(pages.dashboardPage.header.getUserName(newUser.name)).toBeVisible();
      });
    },
  );

  test.describe("Invalid data", () => {
    for (const { testId, suffix, email, password, expectError } of invalidSignUpParamTests) {
      test(
        `SU-002.${testId} should block registration ${suffix}`,
        { tag: ["@guest", "@regression"] },
        async ({ pages }) => {
          await test.step("Submit sign up form", async () => {
            await pages.signUpPage.signUp(validUser.name, email, password);
          });

          await test.step("Registration is blocked", async () => {
            await expectError(pages.signUpPage);
          });
        },
      );
    }
  });
});
