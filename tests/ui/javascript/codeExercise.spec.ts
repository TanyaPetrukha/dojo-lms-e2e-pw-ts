import { expect, test } from "@fixtures/fixtures";
import type { ExerciseData } from "@interfaces/ExerciseInterface.interface";
import {
  codeTimeoutMs,
  codeMessages,
  codeSolutions,
  newCodeExercise,
  newPublishedChapter,
  newPublishedCourse,
} from "./codeExercise.data";

test.describe("JavaScript: student solves a code exercise", () => {
  test.use({ userRole: "existingStudent" });

  let courseId: string;
  let chapterId: string;
  let codeExerciseData: ExerciseData;

  test.beforeEach(async ({ adminApiClient, apiClient, pages }) => {
    codeExerciseData = newCodeExercise();
    courseId = await adminApiClient.courses.createCourseId(newPublishedCourse());
    chapterId = await adminApiClient.chapters.createChapterId(courseId, newPublishedChapter());
    await adminApiClient.exercises.createExerciseId(courseId, chapterId, codeExerciseData);

    const response = await apiClient.courses.enrollCourse(courseId);
    await expect(response, "Enroll student via API failed").toBeOK();

    await pages.lessonPage.openLessonPage(courseId, chapterId);
    await pages.lessonPage.openExercisesTab();
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test(
    "JS-001 should pass all tests with a correct solution",
    { tag: ["@student", "@javascript", "@smoke"] },
    async ({ pages }) => {
      const { exerciseCard } = pages.lessonPage;

      await test.step("Run correct solution", async () => {
        await expect(exerciseCard.getCodeInputByTitle(codeExerciseData.title)).toHaveValue(
          codeSolutions.starter,
        );
        await exerciseCard.solveCodeExercise(codeExerciseData.title, codeSolutions.correct);
      });

      await test.step("Solution passes", async () => {
        await expect(exerciseCard.getResultStatusByTitle(codeExerciseData.title)).toHaveText(
          codeMessages.allTestsPassed,
        );
        await expect(exerciseCard.getPassedBadgeByTitle(codeExerciseData.title)).toBeVisible();
      });
    },
  );

  test(
    "JS-002 should show failed tests for a wrong answer",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      const { exerciseCard } = pages.lessonPage;

      await test.step("Run wrong solution", async () => {
        await exerciseCard.solveCodeExercise(codeExerciseData.title, codeSolutions.wrong);
      });

      await test.step("Failure details are shown", async () => {
        await expect(exerciseCard.getResultStatusByTitle(codeExerciseData.title)).toContainText(
          codeMessages.firstTestFailed,
        );
        await expect(exerciseCard.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });
    },
  );

  test(
    "JS-003 should show syntax error and not save the attempt",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      const { exerciseCard } = pages.lessonPage;

      await test.step("Run code with syntax error", async () => {
        await exerciseCard.solveCodeExercise(codeExerciseData.title, codeSolutions.syntaxError);
      });

      await test.step("Syntax error is shown", async () => {
        await expect(exerciseCard.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.syntaxError,
        );
        await expect(exerciseCard.getResultStatusByTitle(codeExerciseData.title)).toBeHidden();
        await expect(exerciseCard.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });

      await test.step("Broken code is not saved after reload", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openExercisesTab();
        await expect(exerciseCard.getCodeInputByTitle(codeExerciseData.title)).toHaveValue(
          codeSolutions.starter,
        );
      });
    },
  );

  test(
    "JS-004 should stop an infinite loop by timeout",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      const { exerciseCard } = pages.lessonPage;

      await test.step("Run code with infinite loop", async () => {
        await exerciseCard.solveCodeExercise(codeExerciseData.title, codeSolutions.infiniteLoop);
      });

      await test.step("Timeout error is shown", async () => {
        await expect(exerciseCard.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.timeout,
          { timeout: codeTimeoutMs },
        );
        await expect(exerciseCard.getRunTestsButtonByTitle(codeExerciseData.title)).toBeEnabled();
        await expect(exerciseCard.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });
    },
  );

  test(
    "JS-005 should require the solve function",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      const { exerciseCard } = pages.lessonPage;

      await test.step("Run code without solve function", async () => {
        await exerciseCard.solveCodeExercise(codeExerciseData.title, codeSolutions.withoutSolve);
      });

      await test.step("Solve function error is shown", async () => {
        await expect(exerciseCard.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.solveRequired,
        );
      });
    },
  );

  test(
    "JS-006 should show runtime error message",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      const { exerciseCard } = pages.lessonPage;

      await test.step("Run code that throws an error", async () => {
        await exerciseCard.solveCodeExercise(codeExerciseData.title, codeSolutions.runtimeError);
      });

      await test.step("Runtime error is shown", async () => {
        await expect(exerciseCard.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.runtimeError,
        );
        await expect(exerciseCard.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });
    },
  );

  test(
    "JS-007 should keep correct solution after reload",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      const { exerciseCard } = pages.lessonPage;

      await test.step("Run correct solution", async () => {
        await exerciseCard.solveCodeExercise(codeExerciseData.title, codeSolutions.correct);
        await expect(exerciseCard.getPassedBadgeByTitle(codeExerciseData.title)).toBeVisible();
      });

      await test.step("Reload lesson and open exercises", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openExercisesTab();
      });

      await test.step("Saved code and passed badge are shown", async () => {
        await expect(exerciseCard.getCodeInputByTitle(codeExerciseData.title)).toHaveValue(
          codeSolutions.correct,
        );
        await expect(exerciseCard.getPassedBadgeByTitle(codeExerciseData.title)).toBeVisible();
      });
    },
  );
});
