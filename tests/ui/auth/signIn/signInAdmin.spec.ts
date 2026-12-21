import { expect, test } from "@fixtures/fixtures";
import { adminUser } from "./signIn.data";

test.describe("Sign in: admin", () => {
  test(
    "SI-003 should sign in as admin and see admin navigation",
    { tag: ["@admin", "@smoke"] },
    async ({ pages }) => {
      await test.step("Open sign in page", async () => {
        await pages.signInPage.openSignInPage();
      });

      await test.step("Sign in with admin credentials", async () => {
        await pages.signInPage.signIn(adminUser.email, adminUser.password);
      });

      await test.step("Admin is on dashboard with admin link", async () => {
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.dashboardPage.header.locators.adminCoursesLinkLocator).toBeVisible();
      });
    },
  );
});
