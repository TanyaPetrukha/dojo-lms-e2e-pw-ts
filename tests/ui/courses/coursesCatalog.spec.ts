import { expect, test } from "@fixtures/fixtures";
import type { CourseData } from "@interfaces/CourseInterface.interface";
import { newCatalogCourses } from "./coursesCatalog.data";

test.describe("Courses: catalog for guest", () => {
  let uniqueId: string;
  let publishedCourse: CourseData;
  let draftCourse: CourseData;
  let otherCategoryCourse: CourseData;
  let courseIds: Record<"published" | "draft" | "otherCategory", string>;

  test.beforeEach(async ({ adminApiClient }) => {
    ({ uniqueId, publishedCourse, draftCourse, otherCategoryCourse } = newCatalogCourses());

    courseIds = {
      published: await adminApiClient.courses.createCourseId(publishedCourse),
      draft: await adminApiClient.courses.createCourseId(draftCourse),
      otherCategory: await adminApiClient.courses.createCourseId(otherCategoryCourse),
    };
  });

  test.afterEach(async ({ adminApiClient }) => {
    for (const courseId of Object.values(courseIds)) {
      await adminApiClient.courses.deleteCourse(courseId);
    }
  });

  test(
    "CT-001 should find published courses and hide drafts in search",
    { tag: ["@guest", "@courses", "@smoke"] },
    async ({ pages }) => {
      await test.step("Search courses by unique id", async () => {
        await pages.coursesCatalogPage.openCoursesCatalogPage();
        await pages.coursesCatalogPage.searchCourses(uniqueId);
      });

      await test.step("Only published courses are shown", async () => {
        await expect(pages.coursesCatalogPage.locators.courseCardsLocator).toHaveCount(2);
        await expect(pages.coursesCatalogPage.getCourseCardByTitle(publishedCourse.title)).toBeVisible();
        await expect(pages.coursesCatalogPage.getCourseCardByTitle(otherCategoryCourse.title)).toBeVisible();
        await expect(pages.coursesCatalogPage.getCourseCardByTitle(draftCourse.title)).toBeHidden();
      });
    },
  );

  test(
    "CT-002 should filter courses by category",
    { tag: ["@guest", "@courses", "@regression"] },
    async ({ pages }) => {
      await test.step("Filter catalog by category", async () => {
        await pages.coursesCatalogPage.openCoursesCatalogPage();
        await pages.coursesCatalogPage.filterByCategory(publishedCourse.category);
      });

      await test.step("Only course from this category is shown", async () => {
        await expect(pages.coursesCatalogPage.locators.courseCardsLocator).toHaveCount(1);
        await expect(pages.coursesCatalogPage.getCourseCardByTitle(publishedCourse.title)).toBeVisible();
      });
    },
  );

  test(
    "CT-003 should show empty state when nothing is found",
    { tag: ["@guest", "@courses", "@regression"] },
    async ({ pages }) => {
      await test.step("Search for a non-existent course", async () => {
        await pages.coursesCatalogPage.openCoursesCatalogPage();
        await pages.coursesCatalogPage.searchCourses(`no-such-course-${uniqueId}`);
      });

      await test.step("Empty state is shown", async () => {
        await expect(pages.coursesCatalogPage.locators.emptyStateLocator).toBeVisible();
        await expect(pages.coursesCatalogPage.locators.courseCardsLocator).toHaveCount(0);
      });
    },
  );

  test(
    "CT-004 should open published course page",
    { tag: ["@guest", "@courses", "@regression"] },
    async ({ pages }) => {
      await test.step("Open published course by URL", async () => {
        await pages.coursePage.openCoursePage(courseIds.published);
      });

      await test.step("Course page is opened", async () => {
        await expect(pages.coursePage.locators.headingLocator).toHaveText(publishedCourse.title);
      });
    },
  );

  test(
    "CT-005 should show not found page for draft course",
    { tag: ["@guest", "@courses", "@regression"] },
    async ({ pages }) => {
      await test.step("Open draft course by URL", async () => {
        await pages.coursePage.openCoursePage(courseIds.draft);
      });

      await test.step("Not found page is shown", async () => {
        await expect(pages.coursePage.locators.notFoundHeadingLocator).toBeVisible();
      });
    },
  );
});
