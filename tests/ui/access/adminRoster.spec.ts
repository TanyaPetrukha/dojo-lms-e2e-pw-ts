import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface";
import type { CourseData } from "@interfaces/CourseInterface";
import {
  accessMessages,
  courseMessages,
  newPublishedChapter,
  newPublishedCourse,
  newUnknownEmail,
  studentUser,
} from "./adminRoster.data";

test.describe("Access: admin manages course participants", () => {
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

  test.describe("Admin UI", () => {
    test.use({ userRole: "admin" });

    test(
      "AC-004 should add a student to the course by email",
      { tag: ["@admin", "@access", "@smoke"] },
      async ({ pages }) => {
        await test.step("Add student on admin course page", async () => {
          await pages.adminCoursePage.openAdminCoursePage(courseId);
          await pages.adminCoursePage.addStudentByEmail(studentUser.email);
        });

        await test.step("Student is listed as participant", async () => {
          await expect(pages.adminCoursePage.locators.participantsStatusLocator).toHaveText(
            courseMessages.saved,
          );
          await expect(pages.adminCoursePage.locators.participantsHeadingLocator).toHaveText(
            accessMessages.participantsHeading(1),
          );
          await expect(
            pages.adminCoursePage.locators.getParticipantItemLocatorByEmail(studentUser.email),
          ).toContainText(studentUser.name);
        });
      },
    );

    test(
      "AC-005 should show error for unknown student email",
      { tag: ["@admin", "@access", "@regression"] },
      async ({ pages }) => {
        await test.step("Add unknown email on admin course page", async () => {
          await pages.adminCoursePage.openAdminCoursePage(courseId);
          await pages.adminCoursePage.addStudentByEmail(newUnknownEmail());
        });

        await test.step("Error is shown and participants list is empty", async () => {
          await expect(pages.adminCoursePage.locators.participantsErrorAlertLocator).toContainText(
            accessMessages.userNotFound,
          );
          await expect(pages.adminCoursePage.locators.participantItemsLocator).toHaveCount(0);
        });
      },
    );

    test(
      "AC-006 should revoke student access",
      { tag: ["@admin", "@access", "@regression"] },
      async ({ pages, adminApiClient }) => {
        const response = await adminApiClient.courses.addStudent(courseId, studentUser.email);
        await expect(response, "Add student via API failed").toBeOK();

        await test.step("Revoke access on admin course page", async () => {
          await pages.adminCoursePage.openAdminCoursePage(courseId);
          await pages.adminCoursePage.revokeAccessByEmail(studentUser.email);
        });

        await test.step("Student is removed from participants", async () => {
          await expect(pages.adminCoursePage.locators.participantsHeadingLocator).toHaveText(
            accessMessages.participantsHeading(0),
          );
          await expect(
            pages.adminCoursePage.locators.getParticipantItemLocatorByEmail(studentUser.email),
          ).toBeHidden();
        });
      },
    );
  });

  test.describe("Student view", () => {
    test(
      "AC-007 should give access to manually added student",
      { tag: ["@student", "@access", "@regression"] },
      async ({ pages, adminApiClient, newStudent }) => {
        const response = await adminApiClient.courses.addStudent(courseId, newStudent.email);
        await expect(response, "Add student via API failed").toBeOK();

        await test.step("Continue course from dashboard", async () => {
          await pages.dashboardPage.openDashboardPage();
          await pages.dashboardPage.continueCourseByTitle(courseData.title);
        });

        await test.step("Chapter is opened", async () => {
          const lessonUrl = `/learn/${courseId}/${chapterId}`;
          await expect(pages.lessonPage.page).toHaveURL(lessonUrl);
          await expect(pages.lessonPage.locators.headingLocator).toHaveText(chapterData.title);
        });
      },
    );

    test(
      "AC-008 should close the course after access is revoked",
      { tag: ["@student", "@access", "@regression"] },
      async ({ pages, adminApiClient, newStudent }) => {
        const addResponse = await adminApiClient.courses.addStudent(courseId, newStudent.email);
        await expect(addResponse, "Add student via API failed").toBeOK();

        const removeResponse = await adminApiClient.courses.removeStudent(courseId, newStudent.email);
        await expect(removeResponse, "Remove student via API failed").toBeOK();

        await test.step("Course is not shown on dashboard", async () => {
          await pages.dashboardPage.openDashboardPage();

          await expect(pages.dashboardPage.locators.emptyStateLocator).toBeVisible();
          await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toBeHidden();
        });

        await test.step("Lesson URL redirects to courses", async () => {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          await expect(pages.lessonPage.page).toHaveURL("/courses");
        });

        await test.step("Course page offers enrollment again", async () => {
          await pages.studentCoursePage.openStudentCoursePage(courseId);
          await expect(pages.studentCoursePage.locators.enrollButtonLocator).toBeVisible();
        });
      },
    );
  });
});
