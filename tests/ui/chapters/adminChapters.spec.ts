import { expect, test } from "@fixtures/fixtures";
import {
  courseMessages,
  newChaptersForReorder,
  newDraftChapter,
  newDraftCourse,
  newUpdatedChapter,
} from "./adminChapters.data";

test.describe("Chapters: admin CRUD and reorder via UI", () => {
  test.use({ userRole: "admin" });

  let courseId: string;

  test.beforeEach(async ({ adminApiClient }) => {
    courseId = await adminApiClient.courses.createCourseId(newDraftCourse());
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "CH-001 should create a chapter from course page",
    { tag: ["@admin", "@chapters", "@smoke"] },
    async ({ pages }) => {
      const chapterData = newDraftChapter();

      await test.step("Create chapter on admin course page", async () => {
        await pages.adminCoursePage.openAdminCoursePage(courseId);
        await pages.adminCoursePage.createChapter(chapterData);
      });

      await test.step("Chapter page is opened", async () => {
        await expect(pages.adminChapterPage.page).toHaveURL(
          new RegExp(`/admin/courses/${courseId}/chapters/[\\w-]+$`),
        );
        await expect(pages.adminChapterPage.locators.headingLocator).toHaveText(chapterData.title);
      });

      await test.step("Chapter is listed on course page", async () => {
        await pages.adminCoursePage.openAdminCoursePage(courseId);
        await expect(
          pages.adminCoursePage.locators.getChapterLinkLocatorByTitle(chapterData.title),
        ).toBeVisible();
      });
    },
  );

  test(
    "CH-002 should edit chapter title and notes",
    { tag: ["@admin", "@chapters", "@regression"] },
    async ({ pages, adminApiClient }) => {
      const chapterId = await adminApiClient.chapters.createChapterId(courseId, newDraftChapter());
      const updatedChapterData = newUpdatedChapter();

      await test.step("Edit chapter on admin chapter page", async () => {
        await pages.adminChapterPage.openAdminChapterPage(courseId, chapterId);
        await pages.adminChapterPage.chapterForm.saveChapter(updatedChapterData);
      });

      await test.step("Changes are saved", async () => {
        await expect(pages.adminChapterPage.chapterForm.locators.successStatusLocator).toHaveText(
          courseMessages.saved,
        );
        await expect(pages.adminChapterPage.locators.headingLocator).toHaveText(updatedChapterData.title);
      });

      await test.step("Changes persist after reload", async () => {
        await pages.adminChapterPage.openAdminChapterPage(courseId, chapterId);
        await expect(pages.adminChapterPage.chapterForm.locators.titleInputLocator).toHaveValue(
          updatedChapterData.title,
        );
        await expect(pages.adminChapterPage.chapterForm.locators.notesInputLocator).toHaveValue(
          updatedChapterData.notes!,
        );
      });
    },
  );

  test(
    "CH-003 should delete a chapter",
    { tag: ["@admin", "@chapters", "@regression"] },
    async ({ pages, adminApiClient }) => {
      const chapterData = newDraftChapter();
      const chapterId = await adminApiClient.chapters.createChapterId(courseId, chapterData);

      await test.step("Delete chapter on admin chapter page", async () => {
        await pages.adminChapterPage.openAdminChapterPage(courseId, chapterId);
        await pages.adminChapterPage.deleteChapter();
      });

      await test.step("Chapter is removed from course page", async () => {
        await expect(pages.adminCoursePage.page).toHaveURL(new RegExp(`/admin/courses/${courseId}$`));
        await expect(
          pages.adminCoursePage.locators.getChapterLinkLocatorByTitle(chapterData.title),
        ).toBeHidden();
      });
    },
  );

  test(
    "CH-004 should move a chapter up and keep the new order",
    { tag: ["@admin", "@chapters", "@regression"] },
    async ({ pages, adminApiClient }) => {
      const [firstChapter, secondChapter, thirdChapter] = newChaptersForReorder();
      const firstChapterId = await adminApiClient.chapters.createChapterId(courseId, firstChapter);
      await adminApiClient.chapters.createChapterId(courseId, secondChapter);
      await adminApiClient.chapters.createChapterId(courseId, thirdChapter);

      await test.step("Move last chapter up", async () => {
        await pages.adminCoursePage.openAdminCoursePage(courseId);
        await expect(pages.adminCoursePage.locators.chapterLinksLocator).toHaveText([
          firstChapter.title,
          secondChapter.title,
          thirdChapter.title,
        ]);
        await pages.adminCoursePage.moveChapterUpByTitle(thirdChapter.title);
      });

      await test.step("New order persists after reload", async () => {
        await expect(pages.adminCoursePage.locators.chapterLinksLocator).toHaveText([
          firstChapter.title,
          thirdChapter.title,
          secondChapter.title,
        ]);
        await pages.adminCoursePage.reloadAdminCoursePage();
        await expect(pages.adminCoursePage.locators.chapterLinksLocator).toHaveText([
          firstChapter.title,
          thirdChapter.title,
          secondChapter.title,
        ]);
      });

      await test.step("Lesson navigation shows new order", async () => {
        await pages.lessonPage.openLessonPage(courseId, firstChapterId);
        await expect(pages.lessonPage.locators.chapterNavLinksLocator).toHaveText([
          `1. ${firstChapter.title}`,
          `2. ${thirdChapter.title}`,
          `3. ${secondChapter.title}`,
        ]);
      });
    },
  );
});
