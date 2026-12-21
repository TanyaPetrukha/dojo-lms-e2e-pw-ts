import { expect, test } from "@fixtures/fixtures";
import type { ChapterData } from "@interfaces/ChapterInterface.interface";
import type { CourseData } from "@interfaces/CourseInterface.interface";
import type { ExerciseData } from "@interfaces/ExerciseInterface.interface";
import type { UserData } from "@interfaces/UserInterface.interface";
import type { PageManager } from "@pages/PageManager";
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
} from "./courseCompletion.data";

// Published chapters: plain, with quiz, with homework. The draft chapter must not be counted
const publishedChaptersCount = 3;

test.describe("Completion: course is completed only when all work is done", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let courseData: CourseData;
  let homeworkChapter: ChapterData;
  let quizData: ExerciseData;
  let chapterIds: Record<"plain" | "quiz" | "homework", string>;

  test.beforeEach(async ({ adminApiClient, apiClient }) => {
    courseData = newPublishedCourse();
    homeworkChapter = newHomeworkChapter();
    quizData = newQuiz();

    courseId = await adminApiClient.courses.createCourseId(courseData);
    chapterIds = {
      plain: await adminApiClient.chapters.createChapterId(courseId, newPublishedChapter()),
      quiz: await adminApiClient.chapters.createChapterId(courseId, newPublishedChapter()),
      homework: await adminApiClient.chapters.createChapterId(courseId, homeworkChapter),
    };
    await adminApiClient.chapters.createChapterId(courseId, newDraftChapter());
    await adminApiClient.exercises.createExerciseId(courseId, chapterIds.quiz, quizData);

    const response = await apiClient.courses.enrollCourse(courseId);
    await expect(response, "Enroll student via API failed").toBeOK();
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  async function readChapter(pages: PageManager, chapterId: string) {
    await pages.lessonPage.openLessonPage(courseId, chapterId);
    await pages.lessonPage.markChapterAsRead();
    await expect(pages.lessonPage.locators.chapterReadMessageLocator).toBeVisible();
  }

  async function readAllChapters(pages: PageManager) {
    for (const chapterId of Object.values(chapterIds)) {
      await readChapter(pages, chapterId);
    }
  }

  async function passQuiz(pages: PageManager) {
    const { exerciseCard } = pages.lessonPage;
    await pages.lessonPage.openLessonPage(courseId, chapterIds.quiz);
    await pages.lessonPage.openExercisesTab();
    await exerciseCard.answerQuiz(quizData.title, quizOptions.correct);
    await expect(exerciseCard.getPassedBadgeByTitle(quizData.title)).toBeVisible();
  }

  async function submitAndAcceptHomework(pages: PageManager, adminPages: PageManager, student: UserData) {
    await pages.lessonPage.openLessonPage(courseId, chapterIds.homework);
    await pages.lessonPage.openHomeworkTab();
    await pages.lessonPage.submitHomework(homeworkAnswer);
    await expect(pages.lessonPage.locators.resubmitHomeworkButtonLocator).toBeVisible();

    await adminPages.adminCoursePage.openAdminCoursePage(courseId);
    await adminPages.adminCoursePage.reviewHomework(student.name, homeworkChapter.title, {
      status: "ACCEPTED",
      feedback: "",
    });
    await expect(
      adminPages.adminCoursePage.getSubmissionSummary(student.name, homeworkChapter.title),
    ).toContainText(homeworkStatuses.accepted);
  }

  async function expectCourseProgress(
    pages: PageManager,
    badge: string,
    completedChapters: number,
    percent: number,
  ) {
    await pages.dashboardPage.openDashboardPage();
    await expect(pages.dashboardPage.getCourseStatusBadgeByTitle(courseData.title)).toHaveText(badge);
    await expect(pages.dashboardPage.getCourseCardByTitle(courseData.title)).toContainText(
      completedChaptersText(completedChapters, publishedChaptersCount),
    );
    await expect(pages.dashboardPage.getCourseProgressBarByTitle(courseData.title)).toHaveJSProperty(
      "value",
      percent,
    );
  }

  test(
    "CP-001 should not complete the course by reading only",
    { tag: ["@student", "@completion", "@smoke"] },
    async ({ pages }) => {
      await test.step("Read all published chapters", async () => {
        await readAllChapters(pages);
      });

      await test.step("Only the plain chapter is completed", async () => {
        await expectCourseProgress(pages, courseProgressBadges.inProgress, 1, 33);
      });
    },
  );

  test(
    "CP-002 should not complete a chapter with passed quiz until it is read",
    { tag: ["@student", "@completion", "@regression"] },
    async ({ pages }) => {
      await test.step("Pass quiz without reading the chapter", async () => {
        await passQuiz(pages);
      });

      await test.step("No chapter is completed", async () => {
        await expectCourseProgress(pages, courseProgressBadges.inProgress, 0, 0);
      });
    },
  );

  test(
    "CP-003 should complete the course when all work is done",
    { tag: ["@student", "@admin", "@completion", "@regression"] },
    async ({ pages, adminPages, currentUser }) => {
      await test.step("Read all chapters and pass quiz", async () => {
        await readAllChapters(pages);
        await passQuiz(pages);
      });

      await test.step("Course is not completed before homework is accepted", async () => {
        await expectCourseProgress(pages, courseProgressBadges.inProgress, 2, 67);
      });

      await test.step("Submit homework and accept it as admin", async () => {
        await submitAndAcceptHomework(pages, adminPages, currentUser);
      });

      await test.step("Course is completed", async () => {
        await expectCourseProgress(pages, courseProgressBadges.completed, 3, 100);
      });
    },
  );

  test(
    "CP-004 should return completed course to in progress after unmarking a chapter",
    { tag: ["@student", "@admin", "@completion", "@regression"] },
    async ({ pages, adminPages, currentUser }) => {
      await test.step("Complete the course", async () => {
        await readAllChapters(pages);
        await passQuiz(pages);
        await submitAndAcceptHomework(pages, adminPages, currentUser);
        await expectCourseProgress(pages, courseProgressBadges.completed, 3, 100);
      });

      await test.step("Unmark plain chapter as read", async () => {
        await pages.lessonPage.openLessonPage(courseId, chapterIds.plain);
        await pages.lessonPage.unmarkChapterAsRead();
        await expect(pages.lessonPage.locators.markAsReadButtonLocator).toBeVisible();
      });

      await test.step("Course is in progress again", async () => {
        await expectCourseProgress(pages, courseProgressBadges.inProgress, 2, 67);
      });
    },
  );
});
