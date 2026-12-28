import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface";
import { newDraftChapter, newPublishedChapter, newPublishedCourse } from "./chapterNavigation.data";

test.describe("Chapters: student navigation and draft visibility", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let firstChapter: ChapterData;
  let draftChapter: ChapterData;
  let lastChapter: ChapterData;
  let firstChapterId: string;
  let draftChapterId: string;
  let lastChapterId: string;

  // Course order: first (published), draft, last (published)
  test.beforeEach(async ({ adminApiClient, apiClient }) => {
    const createdCourse = await adminApiClient.courses.createCourse(newPublishedCourse(), {
      failOnStatusCode: true,
    });
    courseId = createdCourse.id;

    firstChapter = newPublishedChapter();
    draftChapter = newDraftChapter();
    lastChapter = newPublishedChapter();

    const createdFirstChapter = await adminApiClient.chapters.createChapter(courseId, firstChapter, {
      failOnStatusCode: true,
    });
    firstChapterId = createdFirstChapter.id;

    const createdDraftChapter = await adminApiClient.chapters.createChapter(courseId, draftChapter, {
      failOnStatusCode: true,
    });
    draftChapterId = createdDraftChapter.id;

    const createdLastChapter = await adminApiClient.chapters.createChapter(courseId, lastChapter, {
      failOnStatusCode: true,
    });
    lastChapterId = createdLastChapter.id;

    const response = await apiClient.courses.enrollCourse(courseId);
    await expect(response, "Enroll student via API failed").toBeOK();
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "CH-005 should hide draft chapter from course program and lesson navigation",
    { tag: ["@student", "@chapters", "@smoke"] },
    async ({ pages }) => {
      await test.step("Course program shows only published chapters", async () => {
        await pages.studentCoursePage.openStudentCoursePage(courseId);
        await expect(pages.studentCoursePage.locators.programChapterLinksLocator).toHaveText([
          firstChapter.title,
          lastChapter.title,
        ]);
      });

      await test.step("Lesson navigation shows only published chapters", async () => {
        await pages.lessonPage.openLessonPage(courseId, firstChapterId);
        await expect(pages.lessonPage.locators.chapterNavLinksLocator).toHaveText([
          `1. ${firstChapter.title}`,
          `2. ${lastChapter.title}`,
        ]);
      });
    },
  );

  test(
    "CH-006 should show not found page for draft chapter",
    { tag: ["@student", "@chapters", "@regression"] },
    async ({ pages }) => {
      await test.step("Open draft chapter by URL", async () => {
        await pages.lessonPage.openLessonPage(courseId, draftChapterId);
      });

      await test.step("Not found page is shown", async () => {
        await expect(pages.lessonPage.locators.notFoundHeadingLocator).toBeVisible();
      });
    },
  );

  test(
    "CH-007 should navigate between chapters skipping draft",
    { tag: ["@student", "@chapters", "@regression"] },
    async ({ pages }) => {
      await test.step("Open first chapter", async () => {
        await pages.lessonPage.openLessonPage(courseId, firstChapterId);

        await expect(pages.lessonPage.locators.headingLocator).toHaveText(firstChapter.title);
        await expect(pages.lessonPage.locators.previousChapterLinkLocator).toBeHidden();
      });

      await test.step("Next chapter link skips draft", async () => {
        await pages.lessonPage.goToNextChapter();

        const lastChapterUrl = `/learn/${courseId}/${lastChapterId}`;
        await expect(pages.lessonPage.page).toHaveURL(lastChapterUrl);
        await expect(pages.lessonPage.locators.headingLocator).toHaveText(lastChapter.title);
        await expect(pages.lessonPage.locators.currentChapterLinkLocator).toHaveText(
          `2. ${lastChapter.title}`,
        );
      });

      await test.step("Last chapter leads to results", async () => {
        await expect(pages.lessonPage.locators.nextChapterLinkLocator).toBeHidden();
        await expect(pages.lessonPage.locators.toResultsLinkLocator).toBeVisible();
      });

      await test.step("Go back to previous chapter", async () => {
        await pages.lessonPage.goToPreviousChapter();

        const firstChapterUrl = `/learn/${courseId}/${firstChapterId}`;
        await expect(pages.lessonPage.page).toHaveURL(firstChapterUrl);
        await expect(pages.lessonPage.locators.headingLocator).toHaveText(firstChapter.title);
      });
    },
  );
});
