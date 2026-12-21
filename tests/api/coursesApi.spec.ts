import { expect, test } from "@fixtures/fixtures";
import type { CourseDetailResponse, CourseIdResponse } from "@interfaces/CourseInterface.interface";
import { courseMessages, newDraftCourse, newPublishedCourse } from "./coursesApi.data";

test.describe("API: courses without session", () => {
  test(
    "API-001 should return 401 when guest creates a course",
    { tag: ["@guest", "@api", "@regression"] },
    async ({ apiClient }) => {
      const response = await apiClient.courses.createCourse(newDraftCourse());

      expect(response.status()).toBe(401);
      expect(await response.json()).toEqual({
        error: courseMessages.signInRequired,
      });
    },
  );

  test(
    "API-002 should return 401 when guest reads admin courses",
    { tag: ["@guest", "@api", "@regression"] },
    async ({ apiClient }) => {
      const response = await apiClient.courses.getAdminCourses();

      expect(response.status()).toBe(401);
      expect(await response.json()).toEqual({
        error: courseMessages.signInRequired,
      });
    },
  );
});

test.describe("API: courses as admin", () => {
  test.use({ userRole: "admin" });

  let createdCourseIds: string[] = [];

  test.afterEach(async ({ apiClient }) => {
    for (const courseId of createdCourseIds) {
      await apiClient.courses.deleteCourse(courseId);
    }
    createdCourseIds = [];
  });

  test(
    "API-003 should create, read, update and delete a course",
    { tag: ["@admin", "@api", "@smoke"] },
    async ({ apiClient }) => {
      const courseData = newDraftCourse();
      const updatedCourseData = newPublishedCourse();
      let courseId = "";

      await test.step("Create course", async () => {
        const response = await apiClient.courses.createCourse(courseData);
        expect(response.status()).toBe(201);
        courseId = ((await response.json()) as CourseIdResponse).id;
        createdCourseIds.push(courseId);
      });

      await test.step("Read course as admin", async () => {
        const response = await apiClient.courses.getAdminCourse(courseId);
        expect(response.status()).toBe(200);
        const { course } = (await response.json()) as CourseDetailResponse;
        expect(course).toMatchObject({ id: courseId, title: courseData.title });
      });

      await test.step("Update course", async () => {
        const response = await apiClient.courses.updateCourse(courseId, updatedCourseData);
        expect(response.status()).toBe(200);
      });

      await test.step("Updated course is returned by public API", async () => {
        const response = await apiClient.courses.getCourse(courseId);
        expect(response.status()).toBe(200);
        const { course } = (await response.json()) as CourseDetailResponse;
        expect(course.title).toBe(updatedCourseData.title);
      });

      await test.step("Delete course", async () => {
        const response = await apiClient.courses.deleteCourse(courseId);
        expect(response.status()).toBe(200);
        expect(await response.json()).toEqual({ ok: true });
      });

      await test.step("Deleted course is not found", async () => {
        const response = await apiClient.courses.getAdminCourse(courseId);
        expect(response.status()).toBe(404);
      });
    },
  );

  test(
    "API-004 should hide draft course from public API",
    { tag: ["@admin", "@api", "@regression"] },
    async ({ apiClient }) => {
      const courseId = await apiClient.courses.createCourseId(newDraftCourse());
      createdCourseIds.push(courseId);

      const publicResponse = await apiClient.courses.getCourse(courseId);
      expect(publicResponse.status()).toBe(404);
      expect(await publicResponse.json()).toEqual({
        error: courseMessages.courseNotFound,
      });

      const adminResponse = await apiClient.courses.getAdminCourse(courseId);
      expect(adminResponse.status()).toBe(200);
    },
  );

  test(
    "API-005 should return 403 for request with foreign Origin",
    { tag: ["@admin", "@api", "@regression"] },
    async ({ apiClient }) => {
      const response = await apiClient.courses.createCourseWithOrigin(
        newDraftCourse(),
        "http://foreign.test",
      );

      expect(response.status()).toBe(403);
      expect(await response.json()).toEqual({
        error: courseMessages.invalidOrigin,
      });
    },
  );
});
