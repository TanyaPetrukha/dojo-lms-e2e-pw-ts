import { expect, test } from "@fixtures/fixtures";
import { accessMessages, newDraftCourse, newUnknownCourseId } from "./studentAccess.data";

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
        await pages.adminCoursesPage.openAdminCoursesPage();
      });

      await test.step("Student is redirected to dashboard", async () => {
        await expect(pages.dashboardPage.page).toHaveURL(/\/dashboard$/);
        await expect(pages.dashboardPage.locators.headingLocator).toBeVisible();
        await expect(pages.adminCoursesPage.locators.headingLocator).toBeHidden();
      });
    },
  );

  test(
    "RL-003 should return 403 when student creates a course",
    { tag: ["@student", "@roles", "@api", "@regression"] },
    async ({ apiClient }) => {
      const response = await apiClient.courses.createCourse(newDraftCourse());

      expect(response.status()).toBe(403);
      expect(await response.json()).toEqual({
        error: accessMessages.adminRequired,
      });
    },
  );

  test(
    "RL-004 should return 403 when student deletes a course",
    { tag: ["@student", "@roles", "@api", "@regression"] },
    async ({ apiClient }) => {
      const response = await apiClient.courses.deleteCourse(newUnknownCourseId());

      expect(response.status()).toBe(403);
      expect(await response.json()).toEqual({
        error: accessMessages.adminRequired,
      });
    },
  );
});
