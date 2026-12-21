import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface.interface";
import { newDraftChapter, newPublishedChapter, newPublishedCourse } from "./chapterNavigation.data";

test.describe("Chapters: student navigation and draft visibility", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let firstChapter: ChapterData;
  let draftChapter: ChapterData;
  let lastChapter: ChapterData;
  let chapterIds: Record<"first" | "draft" | "last", string>;

  // Course order: first (published), draft, last (published)
  test.beforeEach(async ({ adminApiClient, apiClient }) => {
    courseId = await adminApiClient.courses.createCourseId(newPublishedCourse());
    firstChapter = newPublishedChapter();
    draftChapter = newDraftChapter();
    lastChapter = newPublishedChapter();

    chapterIds = {
      first: await adminApiClient.chapters.createChapterId(courseId, firstChapter),
      draft: await adminApiClient.chapters.createChapterId(courseId, draftChapter),
      last: await adminApiClient.chapters.createChapterId(courseId, lastChapter),
    };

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
        await pages.coursePage.openCoursePage(courseId);
        await expect(pages.coursePage.locators.programChapterLinksLocator).toHaveText([
          firstChapter.title,
          lastChapter.title,
        ]);
      });

      await test.step("Lesson navigation shows only published chapters", async () => {
        await pages.lessonPage.openLessonPage(courseId, chapterIds.first);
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
        await pages.lessonPage.openLessonPage(courseId, chapterIds.draft);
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
        await pages.lessonPage.openLessonPage(courseId, chapterIds.first);
        await expect(pages.lessonPage.locators.headingLocator).toHaveText(firstChapter.title);
        await expect(pages.lessonPage.locators.previousChapterLinkLocator).toBeHidden();
      });

      await test.step("Next chapter link skips draft", async () => {
        await pages.lessonPage.goToNextChapter();
        await expect(pages.lessonPage.page).toHaveURL(new RegExp(`/learn/${courseId}/${chapterIds.last}$`));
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
        await expect(pages.lessonPage.page).toHaveURL(new RegExp(`/learn/${courseId}/${chapterIds.first}$`));
        await expect(pages.lessonPage.locators.headingLocator).toHaveText(firstChapter.title);
      });
    },
  );
});
