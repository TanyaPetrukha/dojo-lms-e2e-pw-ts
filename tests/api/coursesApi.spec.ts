import { expect, test } from "@fixtures/fixtures";
import { courseMessages, foreignOrigin, newDraftCourse, newPublishedCourse } from "./coursesApi.data";

test.describe("API: courses without session", () => {
  test(
    "API-001 should return 401 when guest creates a course",
    { tag: ["@guest", "@api", "@regression"] },
    async ({ apiClient }) => {
      const { response, json } = await apiClient.courses.createCourse(newDraftCourse());

      expect(response.status()).toBe(401);
      expect(json).toEqual({
        error: courseMessages.signInRequired,
      });
    },
  );

  test(
    "API-002 should return 401 when guest reads admin courses",
    { tag: ["@guest", "@api", "@regression"] },
    async ({ apiClient }) => {
      const response = await apiClient.courses.getAdminCourses();
      const responseBody = await response.json();

      expect(response.status()).toBe(401);
      expect(responseBody).toEqual({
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

      const courseId = await test.step("Create course", async () => {
        const { id } = await apiClient.courses.createCourse(courseData, { failOnStatusCode: true });
        createdCourseIds.push(id);

        return id;
      });

      await test.step("Read course as admin", async () => {
        const response = await apiClient.courses.getAdminCourse(courseId);
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(responseBody.course).toMatchObject({ id: courseId, title: courseData.title });
      });

      await test.step("Update course", async () => {
        const response = await apiClient.courses.updateCourse(courseId, updatedCourseData);
        expect(response.status()).toBe(200);
      });

      await test.step("Updated course is returned by public API", async () => {
        const response = await apiClient.courses.getCourse(courseId);
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        expect(responseBody.course.title).toBe(updatedCourseData.title);
      });

      await test.step("Delete course", async () => {
        const response = await apiClient.courses.deleteCourse(courseId);
        expect(response.status()).toBe(200);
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
      const courseData = newDraftCourse();

      const courseId = await test.step("Create draft course", async () => {
        const { id } = await apiClient.courses.createCourse(courseData, { failOnStatusCode: true });
        createdCourseIds.push(id);

        return id;
      });

      await test.step("Draft course is not found in public API", async () => {
        const response = await apiClient.courses.getCourse(courseId);
        const responseBody = await response.json();

        expect(response.status()).toBe(404);
        expect(responseBody).toEqual({
          error: courseMessages.courseNotFound,
        });
      });

      await test.step("Draft course is available to admin", async () => {
        const response = await apiClient.courses.getAdminCourse(courseId);
        expect(response.status()).toBe(200);
      });
    },
  );

  test(
    "API-005 should return 403 for request with foreign Origin",
    { tag: ["@admin", "@api", "@regression"] },
    async ({ apiClient }) => {
      const { response, json } = await apiClient.courses.createCourse(newDraftCourse(), {
        headers: { origin: foreignOrigin },
      });

      expect(response.status()).toBe(403);
      expect(json).toEqual({
        error: courseMessages.invalidOrigin,
      });
    },
  );
});
