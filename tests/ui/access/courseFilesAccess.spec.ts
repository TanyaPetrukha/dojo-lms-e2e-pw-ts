import { expect, test } from "@fixtures/fixtures";
import {
  courseFileName,
  courseFilePath,
  newPublishedChapter,
  newPublishedCourse,
} from "./courseFilesAccess.data";

test.describe("Access: course files for students", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let chapterId: string;

  test.beforeEach(async ({ adminApiClient }) => {
    const createdCourse = await adminApiClient.courses.createCourse(newPublishedCourse(), {
      failOnStatusCode: true,
    });
    courseId = createdCourse.id;

    const createdChapter = await adminApiClient.chapters.createChapter(courseId, newPublishedChapter(), {
      failOnStatusCode: true,
    });
    chapterId = createdChapter.id;

    await adminApiClient.attachments.uploadAttachment(courseId, courseFilePath, { failOnStatusCode: true });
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
        await expect(pages.lessonPage.locators.courseFileLinksLocator).toContainText([courseFileName]);
      });

      await test.step("Download course file", async () => {
        const download = await pages.lessonPage.downloadCourseFileByName(courseFileName);
        expect(download.suggestedFilename()).toBe(courseFileName);
      });
    },
  );
});
