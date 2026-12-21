import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface.interface";
import type { CourseData } from "@interfaces/CourseInterface.interface";
import { newPublishedChapter, newPublishedCourse } from "./courseAccess.data";

test.describe("Access: enrollment and closed content", () => {
  let courseId: string;
  let chapterId: string;
  let courseData: CourseData;
  let chapterData: ChapterData;

  test.beforeEach(async ({ adminApiClient }) => {
    courseData = newPublishedCourse();
    chapterData = newPublishedChapter();
    courseId = await adminApiClient.courses.createCourseId(courseData);
    chapterId = await adminApiClient.chapters.createChapterId(courseId, chapterData);
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test.describe("Student", () => {
    test.use({ userRole: "existingStudent" });

    test(
      "AC-001 should enroll in a course and get access to chapters",
      { tag: ["@student", "@access", "@smoke"] },
      async ({ pages }) => {
        await test.step("Enroll from course page", async () => {
          await pages.coursePage.openCoursePage(courseId);
          await pages.coursePage.enrollInCourse();
        });

        await test.step("Chapters become available", async () => {
          await expect(pages.coursePage.locators.startLearningLinkLocator).toBeVisible();
          await expect(pages.coursePage.locators.enrollButtonLocator).toBeHidden();
          await expect(pages.coursePage.locators.programChapterLinksLocator).toHaveText([chapterData.title]);
        });

        await test.step("Course is shown on dashboard", async () => {
          await pages.dashboardPage.openDashboardPage();
          await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toBeVisible();
        });
      },
    );

    test(
      "AC-002 should keep chapters closed for not enrolled student",
      { tag: ["@student", "@access", "@regression"] },
      async ({ pages }) => {
        await test.step("Chapter titles are shown without links", async () => {
          await pages.coursePage.openCoursePage(courseId);
          await expect(pages.coursePage.locators.programChapterItemsLocator).toContainText([
            chapterData.title,
          ]);
          await expect(pages.coursePage.locators.programChapterLinksLocator).toHaveCount(0);
          await expect(pages.coursePage.locators.enrollButtonLocator).toBeVisible();
        });

        await test.step("Lesson URL redirects to courses", async () => {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          await expect(pages.lessonPage.page).toHaveURL(/\/courses$/);
        });
      },
    );
  });

  test.describe("Guest", () => {
    test.use({ userRole: "guest" });

    test(
      "AC-003 should ask guest to sign in before learning",
      { tag: ["@guest", "@access", "@regression"] },
      async ({ pages }) => {
        await test.step("Course page offers sign in", async () => {
          await pages.coursePage.openCoursePage(courseId);
          await expect(pages.coursePage.locators.signInToLearnLinkLocator).toBeVisible();
          await expect(pages.coursePage.locators.enrollButtonLocator).toBeHidden();
        });

        await test.step("Lesson URL redirects to sign in", async () => {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          await expect(pages.lessonPage.page).toHaveURL(/\/sign-in$/);
        });
      },
    );
  });
});
