import { expect, test } from "@fixtures/fixtures";
import type { ExerciseData } from "@interfaces/ExerciseInterface";
import { newPublishedChapter, newPublishedCourse, newQuiz, quizMessages, quizOptions } from "./quiz.data";

test.describe("Quiz: student answers a quiz exercise", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let chapterId: string;
  let quizData: ExerciseData;

  test.beforeEach(async ({ adminApiClient, apiClient, pages }) => {
    quizData = newQuiz();

    const createdCourse = await adminApiClient.courses.createCourse(newPublishedCourse(), {
      failOnStatusCode: true,
    });
    courseId = createdCourse.id;

    const createdChapter = await adminApiClient.chapters.createChapter(courseId, newPublishedChapter(), {
      failOnStatusCode: true,
    });
    chapterId = createdChapter.id;
    await adminApiClient.exercises.createExercise(courseId, chapterId, quizData, { failOnStatusCode: true });

    const response = await apiClient.courses.enrollCourse(courseId);
    await expect(response, "Enroll student via API failed").toBeOK();

    await pages.lessonPage.openLessonPage(courseId, chapterId);
    await pages.lessonPage.openExercisesTab();
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "QZ-001 should disable answer check until an option is selected",
    { tag: ["@student", "@quiz", "@regression"] },
    async ({ pages }) => {
      await test.step("Check button is disabled", async () => {
        await expect(pages.lessonPage.getCheckAnswerButtonByTitle(quizData.title)).toBeDisabled();
      });

      await test.step("Selecting option enables Check button", async () => {
        await pages.lessonPage.selectQuizOption(quizData.title, quizOptions.wrong);
        await expect(pages.lessonPage.getCheckAnswerButtonByTitle(quizData.title)).toBeEnabled();
      });
    },
  );

  test("QZ-002 should reject a wrong answer", { tag: ["@student", "@quiz", "@smoke"] }, async ({ pages }) => {
    await test.step("Answer quiz wrong", async () => {
      await pages.lessonPage.answerQuiz(quizData.title, quizOptions.wrong);
    });

    await test.step("Wrong answer message is shown", async () => {
      await expect(pages.lessonPage.getResultStatusByTitle(quizData.title)).toHaveText(quizMessages.wrong);
      await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeHidden();
    });
  });

  test(
    "QZ-003 should accept a correct answer",
    { tag: ["@student", "@quiz", "@smoke"] },
    async ({ pages }) => {
      await test.step("Answer quiz correctly", async () => {
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.correct);
      });

      await test.step("Correct answer message and passed badge are shown", async () => {
        await expect(pages.lessonPage.getResultStatusByTitle(quizData.title)).toHaveText(
          quizMessages.correct,
        );
        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeVisible();
      });
    },
  );

  test(
    "QZ-004 should pass the quiz on retry after a wrong answer",
    { tag: ["@student", "@quiz", "@regression"] },
    async ({ pages }) => {
      await test.step("Answer quiz wrong", async () => {
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.wrong);
        await expect(pages.lessonPage.getResultStatusByTitle(quizData.title)).toHaveText(quizMessages.wrong);
      });

      await test.step("Retry with correct answer", async () => {
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.correct);
      });

      await test.step("Quiz is passed", async () => {
        await expect(pages.lessonPage.getResultStatusByTitle(quizData.title)).toHaveText(
          quizMessages.correct,
        );
        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeVisible();
      });
    },
  );

  test(
    "QZ-005 should keep correct result after reload",
    { tag: ["@student", "@quiz", "@regression"] },
    async ({ pages }) => {
      await test.step("Answer quiz correctly", async () => {
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.correct);
        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeVisible();
      });

      await test.step("Reload lesson and open exercises", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openExercisesTab();
      });

      await test.step("Saved answer and passed badge are shown", async () => {
        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeVisible();
        await expect(
          pages.lessonPage.getQuizOptionByTitle(quizData.title, quizOptions.correct),
        ).toBeChecked();
      });
    },
  );

  test(
    "QZ-006 should keep wrong answer after reload without passing",
    { tag: ["@student", "@quiz", "@regression"] },
    async ({ pages }) => {
      await test.step("Answer quiz wrong", async () => {
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.wrong);
        await expect(pages.lessonPage.getResultStatusByTitle(quizData.title)).toHaveText(quizMessages.wrong);
      });

      await test.step("Reload lesson and open exercises", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openExercisesTab();
      });

      await test.step("Saved answer is shown without passed badge", async () => {
        await expect(pages.lessonPage.getQuizOptionByTitle(quizData.title, quizOptions.wrong)).toBeChecked();
        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeHidden();
      });
    },
  );

  test(
    "QZ-007 should keep quiz passed after a later wrong answer",
    { tag: ["@student", "@quiz", "@regression"] },
    async ({ pages }) => {
      await test.step("Answer quiz correctly", async () => {
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.correct);
        await expect(pages.lessonPage.getResultStatusByTitle(quizData.title)).toHaveText(
          quizMessages.correct,
        );
      });

      await test.step("Answer quiz wrong after passing", async () => {
        await pages.lessonPage.answerQuiz(quizData.title, quizOptions.anotherWrong);
        await expect(pages.lessonPage.getResultStatusByTitle(quizData.title)).toHaveText(quizMessages.wrong);
      });

      await test.step("Quiz stays passed after reload", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openExercisesTab();

        await expect(pages.lessonPage.getPassedBadgeByTitle(quizData.title)).toBeVisible();
        await expect(
          pages.lessonPage.getQuizOptionByTitle(quizData.title, quizOptions.anotherWrong),
        ).toBeChecked();
      });
    },
  );
});
