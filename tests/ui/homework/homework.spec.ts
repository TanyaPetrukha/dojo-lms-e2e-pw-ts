import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface";
import type { CourseData } from "@interfaces/CourseInterface";
import {
  completedChaptersText,
  courseMessages,
  homeworkAnswers,
  homeworkFeedback,
  homeworkMessages,
  homeworkStatuses,
  newHomeworkChapter,
  newPublishedCourse,
  studentUser,
  submissionSummaryText,
} from "./homework.data";

// Student acts in `pages`, admin reviews in a separate browser context `adminPages`
test.describe("Homework: submit, review and progress", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let chapterId: string;
  let courseData: CourseData;
  let chapterData: ChapterData;

  test.beforeEach(async ({ adminApiClient, apiClient, pages }) => {
    courseData = newPublishedCourse();
    chapterData = newHomeworkChapter();

    const createdCourse = await adminApiClient.courses.createCourse(courseData, { failOnStatusCode: true });
    courseId = createdCourse.id;

    const createdChapter = await adminApiClient.chapters.createChapter(courseId, chapterData, {
      failOnStatusCode: true,
    });
    chapterId = createdChapter.id;

    const response = await apiClient.courses.enrollCourse(courseId);
    await expect(response, "Enroll student via API failed").toBeOK();

    await pages.lessonPage.openLessonPage(courseId, chapterId);
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "HW-001 should submit homework for review",
    { tag: ["@student", "@admin", "@homework", "@smoke"] },
    async ({ pages, adminPages }) => {
      await test.step("Student submits homework", async () => {
        await pages.lessonPage.openHomeworkTab();
        await pages.lessonPage.submitHomework(homeworkAnswers.first);
      });

      await test.step("Homework waits for review", async () => {
        await expect(pages.lessonPage.locators.homeworkSavedStatusLocator).toHaveText(courseMessages.saved);
        await expect(pages.lessonPage.getHomeworkText(homeworkStatuses.pending)).toBeVisible();
        await expect(pages.lessonPage.locators.resubmitHomeworkButtonLocator).toBeVisible();
      });

      await test.step("Admin sees the submission", async () => {
        await adminPages.adminCoursePage.openAdminCoursePage(courseId);

        await expect(
          adminPages.adminCoursePage.getSubmissionSummary(studentUser.name, chapterData.title),
        ).toHaveText(submissionSummaryText(studentUser.name, chapterData.title, homeworkStatuses.pending));

        await adminPages.adminCoursePage.openSubmission(studentUser.name, chapterData.title);

        await expect(
          adminPages.adminCoursePage.getSubmission(studentUser.name, chapterData.title),
        ).toContainText(homeworkAnswers.first);
      });
    },
  );

  test(
    "HW-002 should require a comment when sending homework to revision",
    { tag: ["@admin", "@homework", "@regression"] },
    async ({ pages, adminPages }) => {
      await test.step("Student submits homework", async () => {
        await pages.lessonPage.openHomeworkTab();
        await pages.lessonPage.submitHomework(homeworkAnswers.first);

        await expect(pages.lessonPage.getHomeworkText(homeworkStatuses.pending)).toBeVisible();
      });

      await test.step("Admin sends homework to revision without comment", async () => {
        await adminPages.adminCoursePage.openAdminCoursePage(courseId);
        await adminPages.adminCoursePage.reviewHomework(studentUser.name, chapterData.title, {
          status: "REVISION",
          feedback: "",
        });
      });

      await test.step("Comment is required", async () => {
        await expect(
          adminPages.adminCoursePage.getReviewAlert(studentUser.name, chapterData.title),
        ).toContainText(homeworkMessages.commentRequired);

        await adminPages.adminCoursePage.reloadAdminCoursePage();

        await expect(
          adminPages.adminCoursePage.getSubmissionSummary(studentUser.name, chapterData.title),
        ).toContainText(homeworkStatuses.pending);
      });
    },
  );

  test(
    "HW-003 should go through submit, revision, resubmit and accept",
    { tag: ["@student", "@admin", "@homework", "@regression"] },
    async ({ pages, adminPages }) => {
      await test.step("Student submits homework", async () => {
        await pages.lessonPage.openHomeworkTab();
        await pages.lessonPage.submitHomework(homeworkAnswers.first);

        await expect(pages.lessonPage.getHomeworkText(homeworkStatuses.pending)).toBeVisible();
      });

      await test.step("Admin sends homework to revision with comment", async () => {
        await adminPages.adminCoursePage.openAdminCoursePage(courseId);
        await adminPages.adminCoursePage.reviewHomework(studentUser.name, chapterData.title, {
          status: "REVISION",
          feedback: homeworkFeedback.revision,
        });

        await expect(
          adminPages.adminCoursePage.getSubmissionSummary(studentUser.name, chapterData.title),
        ).toContainText(homeworkStatuses.revision);
      });

      await test.step("Student sees revision status and comment", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openHomeworkTab();

        await expect(pages.lessonPage.getHomeworkText(homeworkStatuses.revision)).toBeVisible();
        await expect(pages.lessonPage.getHomeworkText(homeworkFeedback.revision)).toBeVisible();
        await expect(pages.lessonPage.locators.homeworkAnswerInputLocator).toHaveValue(homeworkAnswers.first);
      });

      await test.step("Student resubmits homework", async () => {
        await pages.lessonPage.resubmitHomework(homeworkAnswers.second);

        await expect(pages.lessonPage.getHomeworkText(homeworkStatuses.pending)).toBeVisible();
        await expect(pages.lessonPage.getHomeworkText(homeworkFeedback.revision)).toBeHidden();
      });

      await test.step("Admin accepts resubmitted homework", async () => {
        await adminPages.adminCoursePage.openAdminCoursePage(courseId);

        await expect(
          adminPages.adminCoursePage.getSubmission(studentUser.name, chapterData.title),
        ).toContainText(homeworkAnswers.second);

        await adminPages.adminCoursePage.reviewHomework(studentUser.name, chapterData.title, {
          status: "ACCEPTED",
          feedback: homeworkFeedback.accepted,
        });

        await expect(
          adminPages.adminCoursePage.getSubmissionSummary(studentUser.name, chapterData.title),
        ).toContainText(homeworkStatuses.accepted);
      });

      await test.step("Student sees accepted homework", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openHomeworkTab();

        await expect(pages.lessonPage.getHomeworkText(homeworkStatuses.accepted)).toBeVisible();
        await expect(pages.lessonPage.getHomeworkText(homeworkFeedback.accepted)).toBeVisible();
        await expect(pages.lessonPage.getHomeworkText(homeworkMessages.accepted)).toBeVisible();
        await expect(pages.lessonPage.locators.homeworkAnswerInputLocator).toBeHidden();
      });
    },
  );

  test(
    "HW-004 should complete the chapter only after homework is accepted",
    { tag: ["@student", "@admin", "@homework", "@regression"] },
    async ({ pages, adminPages }) => {
      await test.step("Student reads chapter and submits homework", async () => {
        await pages.lessonPage.markChapterAsRead();

        await expect(pages.lessonPage.locators.chapterReadMessageLocator).toBeVisible();

        await pages.lessonPage.openHomeworkTab();
        await pages.lessonPage.submitHomework(homeworkAnswers.first);

        await expect(pages.lessonPage.getHomeworkText(homeworkStatuses.pending)).toBeVisible();
      });

      await test.step("Chapter is not completed while homework is pending", async () => {
        await pages.dashboardPage.openDashboardPage();
        await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
          completedChaptersText(0, 1),
        );
      });

      await test.step("Admin accepts homework", async () => {
        await adminPages.adminCoursePage.openAdminCoursePage(courseId);
        await adminPages.adminCoursePage.reviewHomework(studentUser.name, chapterData.title, {
          status: "ACCEPTED",
          feedback: homeworkFeedback.accepted,
        });

        await expect(
          adminPages.adminCoursePage.getSubmissionSummary(studentUser.name, chapterData.title),
        ).toContainText(homeworkStatuses.accepted);
      });

      await test.step("Chapter is completed", async () => {
        await pages.dashboardPage.openDashboardPage();

        await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
          completedChaptersText(1, 1),
        );
        await expect(pages.dashboardPage.getCourseProgressBarByTitle(courseData.title)).toHaveAttribute(
          "value",
          "100",
        );
      });
    },
  );
});
