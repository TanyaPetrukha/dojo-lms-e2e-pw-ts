import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface";
import type { CourseData } from "@interfaces/CourseInterface";
import type { ExerciseData } from "@interfaces/ExerciseInterface";
import {
  completedChaptersText,
  courseProgressBadges,
  homeworkAnswer,
  homeworkStatuses,
  newDraftChapter,
  newHomeworkChapter,
  newPublishedChapter,
  newPublishedCourse,
  newQuiz,
  quizOptions,
  studentUser,
} from "./courseCompletion.data";

// The draft chapter must not be counted
const publishedChaptersCount = 3;

test.describe("Completion: course is completed only when all work is done", () => {
  test.use({ userRole: "existingStudent" });

  let courseData: CourseData;
  let homeworkChapter: ChapterData;
  let quizData: ExerciseData;
  let courseId: string;
  let plainChapterId: string;
  let quizChapterId: string;
  let homeworkChapterId: string;

  test.beforeEach(async ({ adminApiClient, apiClient }) => {
    courseData = newPublishedCourse();
    homeworkChapter = newHomeworkChapter();
    quizData = newQuiz();

    const course = await adminApiClient.courses.createCourse(courseData, { failOnStatusCode: true });
    courseId = course.id;

    const plain = await adminApiClient.chapters.createChapter(courseId, newPublishedChapter(), {
      failOnStatusCode: true,
    });
    plainChapterId = plain.id;

    const quiz = await adminApiClient.chapters.createChapter(courseId, newPublishedChapter(), {
      failOnStatusCode: true,
    });
    quizChapterId = quiz.id;

    const homework = await adminApiClient.chapters.createChapter(courseId, homeworkChapter, {
      failOnStatusCode: true,
    });
    homeworkChapterId = homework.id;

    await adminApiClient.chapters.createChapter(courseId, newDraftChapter(), { failOnStatusCode: true });
    await adminApiClient.exercises.createExercise(courseId, quizChapterId, quizData, {
      failOnStatusCode: true,
    });

    const response = await apiClient.courses.enrollCourse(courseId);
    await expect(response, "Enroll student via API failed").toBeOK();
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "CP-001 should not complete the course by reading only",
    { tag: ["@student", "@completion", "@smoke"] },
    async ({ pages }) => {
      await test.step("Read all published chapters", async () => {
        for (const chapterId of [plainChapterId, quizChapterId, homeworkChapterId]) {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          await pages.lessonPage.markChapterAsRead();
          await expect(pages.lessonPage.locators.chapterReadMessageLocator).toBeVisible();
        }
      });

      await test.step("Only the plain chapter is completed", async () => {
        await pages.dashboardPage.openDashboardPage();
        await expect(pages.dashboardPage.getCourseStatusBadgeByTitle(courseData.title)).toHaveText(
          courseProgressBadges.inProgress,
        );
        await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
          completedChaptersText(1, publishedChaptersCount),
        );
        await expect(pages.dashboardPage.getCourseProgressBarByTitle(courseData.title)).toHaveAttribute(
          "value",
          "33",
        );
      });
    },
  );

  test(
    "CP-002 should not complete a chapter with passed quiz until it is read",
    { tag: ["@student", "@completion", "@regression"] },
    async ({ pages }) => {
      await test.step("Pass quiz without reading the chapter", async () => {
        await pages.lessonPage.openLessonPage(courseId, quizChapterId);
        await pages.lessonPage.openExercisesTab();
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.correct);
        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeVisible();
      });

      await test.step("No chapter is completed", async () => {
        await pages.dashboardPage.openDashboardPage();
        await expect(pages.dashboardPage.getCourseStatusBadgeByTitle(courseData.title)).toHaveText(
          courseProgressBadges.inProgress,
        );
        await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
          completedChaptersText(0, publishedChaptersCount),
        );
        await expect(pages.dashboardPage.getCourseProgressBarByTitle(courseData.title)).toHaveAttribute(
          "value",
          "0",
        );
      });
    },
  );

  test(
    "CP-003 should complete the course when all work is done and reopen it after unmarking a chapter",
    { tag: ["@student", "@admin", "@completion", "@regression"] },
    async ({ pages, adminPages }) => {
      await test.step("Read all published chapters", async () => {
        for (const chapterId of [plainChapterId, quizChapterId, homeworkChapterId]) {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          await pages.lessonPage.markChapterAsRead();
          await expect(pages.lessonPage.locators.chapterReadMessageLocator).toBeVisible();
        }
      });

      await test.step("Pass quiz", async () => {
        await pages.lessonPage.openLessonPage(courseId, quizChapterId);
        await pages.lessonPage.openExercisesTab();
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.correct);
        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeVisible();
      });

      await test.step("Course is not completed before homework is accepted", async () => {
        await pages.dashboardPage.openDashboardPage();
        await expect(pages.dashboardPage.getCourseStatusBadgeByTitle(courseData.title)).toHaveText(
          courseProgressBadges.inProgress,
        );
        await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
          completedChaptersText(2, publishedChaptersCount),
        );
        await expect(pages.dashboardPage.getCourseProgressBarByTitle(courseData.title)).toHaveAttribute(
          "value",
          "67",
        );
      });

      await test.step("Submit homework as student", async () => {
        await pages.lessonPage.openLessonPage(courseId, homeworkChapterId);
        await pages.lessonPage.openHomeworkTab();
        await pages.lessonPage.submitHomework(homeworkAnswer);
        await expect(pages.lessonPage.locators.resubmitHomeworkButtonLocator).toBeVisible();
      });

      await test.step("Accept homework as admin", async () => {
        await adminPages.adminCoursePage.openAdminCoursePage(courseId);
        await adminPages.adminCoursePage.reviewHomework(studentUser.name, homeworkChapter.title, {
          status: "ACCEPTED",
          feedback: "",
        });
        await expect(
          adminPages.adminCoursePage.getSubmissionSummary(studentUser.name, homeworkChapter.title),
        ).toContainText(homeworkStatuses.accepted);
      });

      await test.step("Course is completed", async () => {
        await pages.dashboardPage.openDashboardPage();
        await expect(pages.dashboardPage.getCourseStatusBadgeByTitle(courseData.title)).toHaveText(
          courseProgressBadges.completed,
        );
        await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
          completedChaptersText(3, publishedChaptersCount),
        );
        await expect(pages.dashboardPage.getCourseProgressBarByTitle(courseData.title)).toHaveAttribute(
          "value",
          "100",
        );
      });

      await test.step("Unmark plain chapter as read", async () => {
        await pages.lessonPage.openLessonPage(courseId, plainChapterId);
        await pages.lessonPage.unmarkChapterAsRead();
        await expect(pages.lessonPage.locators.markAsReadButtonLocator).toBeVisible();
      });

      await test.step("Course is in progress again", async () => {
        await pages.dashboardPage.openDashboardPage();
        await expect(pages.dashboardPage.getCourseStatusBadgeByTitle(courseData.title)).toHaveText(
          courseProgressBadges.inProgress,
        );
        await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
          completedChaptersText(2, publishedChaptersCount),
        );
        await expect(pages.dashboardPage.getCourseProgressBarByTitle(courseData.title)).toHaveAttribute(
          "value",
          "67",
        );
      });
    },
  );
});
