import { expect, test } from "@fixtures/fixtures";
import type { ExerciseData } from "@interfaces/ExerciseInterface";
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

    const createdCourse = await adminApiClient.courses.createCourse(newPublishedCourse(), {
      failOnStatusCode: true,
    });
    courseId = createdCourse.id;

    const createdChapter = await adminApiClient.chapters.createChapter(courseId, newPublishedChapter(), {
      failOnStatusCode: true,
    });
    chapterId = createdChapter.id;
    await adminApiClient.exercises.createExercise(courseId, chapterId, codeExerciseData, {
      failOnStatusCode: true,
    });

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
      await test.step("Run correct solution", async () => {
        await expect(pages.lessonPage.getCodeInputByTitle(codeExerciseData.title)).toHaveValue(
          codeSolutions.starter,
        );
        await pages.lessonPage.solveCodeExercise(codeExerciseData.title, codeSolutions.correct);
      });

      await test.step("Solution passes", async () => {
        await expect(pages.lessonPage.getResultStatusByTitle(codeExerciseData.title)).toHaveText(
          codeMessages.allTestsPassed,
        );
        await expect(pages.lessonPage.getPassedBadgeByTitle(codeExerciseData.title)).toBeVisible();
      });
    },
  );

  test(
    "JS-002 should show failed tests for a wrong answer",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      await test.step("Run wrong solution", async () => {
        await pages.lessonPage.solveCodeExercise(codeExerciseData.title, codeSolutions.wrong);
      });

      await test.step("Failure details are shown", async () => {
        await expect(pages.lessonPage.getResultStatusByTitle(codeExerciseData.title)).toContainText(
          codeMessages.firstTestFailed,
        );
        await expect(pages.lessonPage.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });
    },
  );

  test(
    "JS-003 should show syntax error and not save the attempt",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      await test.step("Run code with syntax error", async () => {
        await pages.lessonPage.solveCodeExercise(codeExerciseData.title, codeSolutions.syntaxError);
      });

      await test.step("Syntax error is shown", async () => {
        await expect(pages.lessonPage.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.syntaxError,
        );
        await expect(pages.lessonPage.getResultStatusByTitle(codeExerciseData.title)).toBeHidden();
        await expect(pages.lessonPage.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });

      await test.step("Broken code is not saved after reload", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openExercisesTab();

        await expect(pages.lessonPage.getCodeInputByTitle(codeExerciseData.title)).toHaveValue(
          codeSolutions.starter,
        );
      });
    },
  );

  test(
    "JS-004 should stop an infinite loop by timeout",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      await test.step("Run code with infinite loop", async () => {
        await pages.lessonPage.solveCodeExercise(codeExerciseData.title, codeSolutions.infiniteLoop);
      });

      await test.step("Timeout error is shown", async () => {
        await expect(pages.lessonPage.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.timeout,
          { timeout: codeTimeoutMs },
        );
        await expect(pages.lessonPage.getRunTestsButtonByTitle(codeExerciseData.title)).toBeEnabled();
        await expect(pages.lessonPage.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });
    },
  );

  test(
    "JS-005 should require the solve function",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      await test.step("Run code without solve function", async () => {
        await pages.lessonPage.solveCodeExercise(codeExerciseData.title, codeSolutions.withoutSolve);
      });

      await test.step("Solve function error is shown", async () => {
        await expect(pages.lessonPage.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.solveRequired,
        );
      });
    },
  );

  test(
    "JS-006 should show runtime error message",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      await test.step("Run code that throws an error", async () => {
        await pages.lessonPage.solveCodeExercise(codeExerciseData.title, codeSolutions.runtimeError);
      });

      await test.step("Runtime error is shown", async () => {
        await expect(pages.lessonPage.getErrorAlertByTitle(codeExerciseData.title)).toContainText(
          codeMessages.runtimeError,
        );
        await expect(pages.lessonPage.getPassedBadgeByTitle(codeExerciseData.title)).toBeHidden();
      });
    },
  );

  test(
    "JS-007 should keep correct solution after reload",
    { tag: ["@student", "@javascript", "@regression"] },
    async ({ pages }) => {
      await test.step("Run correct solution", async () => {
        await pages.lessonPage.solveCodeExercise(codeExerciseData.title, codeSolutions.correct);
        await expect(pages.lessonPage.getPassedBadgeByTitle(codeExerciseData.title)).toBeVisible();
      });

      await test.step("Reload lesson and open exercises", async () => {
        await pages.lessonPage.reloadLessonPage();
        await pages.lessonPage.openExercisesTab();
      });

      await test.step("Saved code and passed badge are shown", async () => {
        await expect(pages.lessonPage.getCodeInputByTitle(codeExerciseData.title)).toHaveValue(
          codeSolutions.correct,
        );
        await expect(pages.lessonPage.getPassedBadgeByTitle(codeExerciseData.title)).toBeVisible();
      });
    },
  );
});
