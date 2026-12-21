import { expect, test } from "@fixtures/fixtures";

test.describe("Sign in: session", () => {
  test(
    "SI-004 should keep session after page reload",
    { tag: ["@student", "@regression"] },
    async ({ pages, registeredUser }) => {
      await test.step("Sign in via UI", async () => {
        await pages.signInPage.openSignInPage();
        await pages.signInPage.signIn(registeredUser.email, registeredUser.password);
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
      });

      await test.step("Reload page", async () => {
        await pages.dashboardPage.reloadDashboardPage();
      });

      await test.step("User is still signed in", async () => {
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.dashboardPage.header.getUserName(registeredUser.name)).toBeVisible();
      });
    },
  );

  test.describe("Authorized student", () => {
    test.use({ userRole: "newStudent" });

    test(
      "SI-005 should log out and lose access to dashboard",
      { tag: ["@student", "@smoke"] },
      async ({ pages, currentUser }) => {
        await test.step("Open dashboard as student", async () => {
          await pages.dashboardPage.openDashboardPage();
          await expect(pages.dashboardPage.header.getUserName(currentUser.name)).toBeVisible();
        });

        await test.step("Log out", async () => {
          await pages.dashboardPage.header.logout();
        });

        await test.step("User is redirected to sign in page", async () => {
          await expect(pages.signInPage.locators.headingLocator).toBeVisible();
          await expect(pages.dashboardPage.header.locators.signInLinkLocator).toBeVisible();
        });

        await test.step("Dashboard is no longer accessible", async () => {
          await pages.dashboardPage.openDashboardPage();
          await expect(pages.signInPage.locators.headingLocator).toBeVisible();
        });
      },
    );
  });

  test(
    "SI-006 should redirect guest from dashboard to sign in page",
    { tag: ["@guest", "@smoke"] },
    async ({ pages }) => {
      await test.step("Open dashboard without session", async () => {
        await pages.dashboardPage.openDashboardPage();
      });

      await test.step("Redirect to sign in page", async () => {
        await expect(pages.signInPage.locators.headingLocator).toBeVisible();
        await expect(pages.dashboardPage.locators.headingLocator).toBeHidden();
      });
    },
  );
});
