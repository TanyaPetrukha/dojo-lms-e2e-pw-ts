import { expect, test } from "@fixtures/fixtures";
import { courseMessages, newDraftCourse, newPublishedCourse, newUpdatedCourse } from "./adminCourses.data";

test.describe("Courses: admin CRUD via UI", () => {
  test.use({ userRole: "admin" });

  let createdCourseIds: string[];

  test.beforeEach(() => {
    createdCourseIds = [];
  });

  test.afterEach(async ({ apiClient }) => {
    for (const courseId of createdCourseIds) {
      await apiClient.courses.deleteCourse(courseId);
    }
  });

  test(
    "CR-001 should create a draft course",
    { tag: ["@admin", "@courses", "@smoke"] },
    async ({ pages }) => {
      const courseData = newDraftCourse();

      await test.step("Create course from admin page", async () => {
        await pages.coursesManagementPage.openCoursesManagementPage();
        await pages.coursesManagementPage.courseForm.createCourse(courseData);
      });

      await test.step("Course page is opened", async () => {
        const coursePageUrl = "/admin/courses/*";
        await pages.adminCoursePage.page.waitForURL(coursePageUrl);
        await expect(pages.adminCoursePage.locators.headingLocator).toHaveText(courseData.title);

        createdCourseIds.push(pages.adminCoursePage.getCourseIdFromUrl());
      });

      await test.step("Course is listed as draft", async () => {
        await pages.coursesManagementPage.openCoursesManagementPage();
        await expect(pages.coursesManagementPage.getCourseItemByTitle(courseData.title)).toContainText(
          courseMessages.draftBadge,
        );
      });
    },
  );

  test(
    "CR-002 should create a published course visible in catalog",
    { tag: ["@admin", "@courses", "@regression"] },
    async ({ pages }) => {
      const courseData = newPublishedCourse();

      await test.step("Create published course from admin page", async () => {
        await pages.coursesManagementPage.openCoursesManagementPage();
        await pages.coursesManagementPage.courseForm.createCourse(courseData);

        await expect(pages.adminCoursePage.locators.headingLocator).toHaveText(courseData.title);

        createdCourseIds.push(pages.adminCoursePage.getCourseIdFromUrl());
      });

      await test.step("Course is listed as published", async () => {
        await pages.coursesManagementPage.openCoursesManagementPage();
        await expect(pages.coursesManagementPage.getCourseItemByTitle(courseData.title)).toContainText(
          courseMessages.publishedBadge,
        );
      });

      await test.step("Course is visible in catalog", async () => {
        await pages.coursesCatalogPage.openCoursesCatalogPage();
        await pages.coursesCatalogPage.searchCourses(courseData.title);

        await expect(pages.coursesCatalogPage.getCourseCardByTitle(courseData.title)).toBeVisible();
      });
    },
  );

  test(
    "CR-003 should edit course title and description",
    { tag: ["@admin", "@courses", "@regression"] },
    async ({ pages, apiClient }) => {
      const courseData = newDraftCourse();
      const updatedCourseData = newUpdatedCourse();

      const { id: courseId } = await apiClient.courses.createCourse(courseData, { failOnStatusCode: true });
      createdCourseIds.push(courseId);

      await test.step("Edit course on admin course page", async () => {
        await pages.adminCoursePage.openAdminCoursePage(courseId);
        await pages.adminCoursePage.courseForm.saveCourse(updatedCourseData);
      });

      await test.step("Changes are saved", async () => {
        await expect(pages.adminCoursePage.courseForm.locators.successStatusLocator).toHaveText(
          courseMessages.saved,
        );
        await expect(pages.adminCoursePage.locators.headingLocator).toHaveText(updatedCourseData.title);
      });

      await test.step("Changes persist after reload", async () => {
        await pages.adminCoursePage.openAdminCoursePage(courseId);

        await expect(pages.adminCoursePage.courseForm.locators.titleInputLocator).toHaveValue(
          updatedCourseData.title,
        );
        await expect(pages.adminCoursePage.courseForm.locators.descriptionInputLocator).toHaveValue(
          updatedCourseData.description,
        );
      });
    },
  );

  test(
    "CR-004 should publish a draft course",
    { tag: ["@admin", "@courses", "@regression"] },
    async ({ pages, apiClient }) => {
      const courseData = newDraftCourse();
      const { id: courseId } = await apiClient.courses.createCourse(courseData, { failOnStatusCode: true });
      createdCourseIds.push(courseId);

      await test.step("Draft is hidden in catalog", async () => {
        await pages.coursesCatalogPage.openCoursesCatalogPage();
        await pages.coursesCatalogPage.searchCourses(courseData.title);

        await expect(pages.coursesCatalogPage.locators.emptyStateLocator).toBeVisible();
      });

      await test.step("Publish course on admin course page", async () => {
        await pages.adminCoursePage.openAdminCoursePage(courseId);
        await pages.adminCoursePage.courseForm.saveCourse({
          ...courseData,
          published: true,
        });

        await expect(pages.adminCoursePage.courseForm.locators.successStatusLocator).toHaveText(
          courseMessages.saved,
        );
      });

      await test.step("Course is visible in catalog", async () => {
        await pages.coursesCatalogPage.openCoursesCatalogPage();
        await pages.coursesCatalogPage.searchCourses(courseData.title);

        await expect(pages.coursesCatalogPage.getCourseCardByTitle(courseData.title)).toBeVisible();
      });
    },
  );

  test(
    "CR-005 should delete a course",
    { tag: ["@admin", "@courses", "@regression"] },
    async ({ pages, apiClient }) => {
      const courseData = newDraftCourse();
      const { id: courseId } = await apiClient.courses.createCourse(courseData, { failOnStatusCode: true });
      createdCourseIds.push(courseId);

      await test.step("Delete course on admin course page", async () => {
        await pages.adminCoursePage.openAdminCoursePage(courseId);
        await pages.adminCoursePage.deleteCourse();
      });

      await test.step("Course is removed from admin list", async () => {
        await expect(pages.coursesManagementPage.locators.headingLocator).toBeVisible();
        await expect(pages.coursesManagementPage.getCourseItemByTitle(courseData.title)).toBeHidden();
      });

      await test.step("Course no longer exists via API", async () => {
        const response = await apiClient.courses.getAdminCourse(courseId);
        expect(response.status()).toBe(404);
      });
    },
  );
});
