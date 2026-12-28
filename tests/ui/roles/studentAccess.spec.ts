import { expect, test } from "@fixtures/fixtures";

test.describe("Roles: student has no admin access", () => {
  test.use({ userRole: "existingStudent" });

  test(
    "RL-001 should not show admin link to student",
    { tag: ["@student", "@roles", "@smoke"] },
    async ({ pages }) => {
      await test.step("Open dashboard", async () => {
        await pages.dashboardPage.openDashboardPage();
      });

      await test.step("Admin link is hidden", async () => {
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.dashboardPage.header.locators.adminCoursesLinkLocator).toBeHidden();
      });
    },
  );

  test(
    "RL-002 should redirect student from admin page to dashboard",
    { tag: ["@student", "@roles", "@regression"] },
    async ({ pages }) => {
      await test.step("Open admin courses page by URL", async () => {
        await pages.coursesManagementPage.openCoursesManagementPage();
      });

      await test.step("Student is redirected to dashboard", async () => {
        await expect(pages.dashboardPage.page).toHaveURL("/dashboard");
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.coursesManagementPage.locators.headingLocator).toBeHidden();
      });
    },
  );
});
