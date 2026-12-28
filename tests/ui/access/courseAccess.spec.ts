import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface";
import type { CourseData } from "@interfaces/CourseInterface";
import { newPublishedChapter, newPublishedCourse } from "./courseAccess.data";

test.describe("Access: enrollment and closed content", () => {
  let courseId: string;
  let chapterId: string;
  let courseData: CourseData;
  let chapterData: ChapterData;

  test.beforeEach(async ({ adminApiClient }) => {
    courseData = newPublishedCourse();
    chapterData = newPublishedChapter();

    const createdCourse = await adminApiClient.courses.createCourse(courseData, { failOnStatusCode: true });
    courseId = createdCourse.id;

    const createdChapter = await adminApiClient.chapters.createChapter(courseId, chapterData, {
      failOnStatusCode: true,
    });
    chapterId = createdChapter.id;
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
          await pages.studentCoursePage.openStudentCoursePage(courseId);
          await pages.studentCoursePage.enrollInCourse();
        });

        await test.step("Chapters become available", async () => {
          await expect(pages.studentCoursePage.locators.startLearningLinkLocator).toBeVisible();
          await expect(pages.studentCoursePage.locators.enrollButtonLocator).toBeHidden();
          await expect(pages.studentCoursePage.locators.programChapterLinksLocator).toHaveText([
            chapterData.title,
          ]);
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
          await pages.studentCoursePage.openStudentCoursePage(courseId);

          await expect(pages.studentCoursePage.locators.programChapterItemsLocator).toContainText([
            chapterData.title,
          ]);
          await expect(pages.studentCoursePage.locators.programChapterLinksLocator).toHaveCount(0);
          await expect(pages.studentCoursePage.locators.enrollButtonLocator).toBeVisible();
        });

        await test.step("Lesson URL redirects to courses", async () => {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          await expect(pages.lessonPage.page).toHaveURL("/courses");
        });
      },
    );
  });

  test.describe("Guest", () => {
    test(
      "AC-003 should ask guest to sign in before learning",
      { tag: ["@guest", "@access", "@regression"] },
      async ({ pages }) => {
        await test.step("Course page offers sign in", async () => {
          await pages.studentCoursePage.openStudentCoursePage(courseId);

          await expect(pages.studentCoursePage.locators.signInToLearnLinkLocator).toBeVisible();
          await expect(pages.studentCoursePage.locators.enrollButtonLocator).toBeHidden();
        });

        await test.step("Lesson URL redirects to sign in", async () => {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          await expect(pages.lessonPage.page).toHaveURL("/sign-in");
        });
      },
    );
  });
});
