import { expect, test } from "@fixtures/fixtures";
import {
  accessMessages,
  newPublishedChapter,
  newPublishedCourse,
  studentMutationParamTests,
} from "./studentAccessApi.data";

test.describe("API: student gets 403 on admin mutations", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let chapterId: string;

  test.beforeEach(async ({ adminApiClient }) => {
    courseId = await adminApiClient.courses.createCourseId(newPublishedCourse());
    chapterId = await adminApiClient.chapters.createChapterId(courseId, newPublishedChapter());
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

        expect(response.status()).toBe(403);
        expect(await response.json()).toEqual({
          error: accessMessages.adminRequired,
        });
      },
    );
  }
});
