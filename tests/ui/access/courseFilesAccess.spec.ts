import { expect, test } from "@fixtures/fixtures";
import {
  accessMessages,
  courseFile,
  newPublishedChapter,
  newPublishedCourse,
} from "./courseFilesAccess.data";

test.describe("Access: course files for students", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let chapterId: string;
  let fileId: string;

  test.beforeEach(async ({ adminApiClient }) => {
    courseId = await adminApiClient.courses.createCourseId(newPublishedCourse());
    chapterId = await adminApiClient.chapters.createChapterId(courseId, newPublishedChapter());
    fileId = await adminApiClient.attachments.uploadAttachmentId(courseId, courseFile);
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "AC-009 should let enrolled student download a course file",
    { tag: ["@student", "@access", "@regression"] },
    async ({ pages, apiClient }) => {
      const response = await apiClient.courses.enrollCourse(courseId);
      await expect(response, "Enroll student via API failed").toBeOK();

      await test.step("Course file is listed in lesson", async () => {
        await pages.lessonPage.openLessonPage(courseId, chapterId);
        await expect(pages.lessonPage.locators.courseFileLinksLocator).toContainText([courseFile.name]);
      });

      await test.step("Download course file", async () => {
        const download = await pages.lessonPage.downloadCourseFileByName(courseFile.name);
        expect(download.suggestedFilename()).toBe(courseFile.name);
      });
    },
  );

  test(
    "AC-010 should block course file for not enrolled student",
    { tag: ["@student", "@access", "@regression"] },
    async ({ apiClient }) => {
      await test.step("Course file request is denied", async () => {
        const response = await apiClient.attachments.getAttachment(courseId, fileId);
        expect(response.status()).toBe(403);
        expect(await response.json()).toEqual({
          error: accessMessages.enrollRequired,
        });
      });
    },
  );
});
