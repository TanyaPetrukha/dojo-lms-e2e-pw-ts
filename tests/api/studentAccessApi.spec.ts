import { expect, test } from "@fixtures/fixtures";
import {
  accessMessages,
  courseFilePath,
  newPublishedChapter,
  newPublishedCourse,
  studentMutationParamTests,
} from "./studentAccessApi.data";

test.describe("API: student gets 403 on admin mutations", () => {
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
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  for (const { testId, suffix, sendRequest } of studentMutationParamTests) {
    test(
      `API-006.${testId} should return 403 when student ${suffix}`,
      { tag: ["@student", "@roles", "@api", "@regression"] },
      async ({ apiClient }) => {
        const response = await sendRequest(apiClient, { courseId, chapterId });
        const responseBody = await response.json();

        expect(response.status()).toBe(403);
        expect(responseBody).toEqual({
          error: accessMessages.adminRequired,
        });
      },
    );
  }
});

test.describe("API: course files access", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let fileId: string;

  test.beforeEach(async ({ adminApiClient }) => {
    const createdCourse = await adminApiClient.courses.createCourse(newPublishedCourse(), {
      failOnStatusCode: true,
    });
    courseId = createdCourse.id;

    const uploadedFile = await adminApiClient.attachments.uploadAttachment(courseId, courseFilePath, {
      failOnStatusCode: true,
    });
    fileId = uploadedFile.id;
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "API-007 should return 403 when not enrolled student requests a course file",
    { tag: ["@student", "@api", "@regression"] },
    async ({ apiClient }) => {
      const response = await apiClient.attachments.getAttachment(courseId, fileId);
      const responseBody = await response.json();

      expect(response.status()).toBe(403);
      expect(responseBody).toEqual({
        error: accessMessages.enrollRequired,
      });
    },
  );
});
