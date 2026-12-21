import { readFile } from "node:fs/promises";
import { expect, test } from "@fixtures/fixtures";
import {
  allowedFileCases,
  createTextFile,
  newPublishedChapter,
  newPublishedCourse,
  rejectedFileCases,
} from "./courseFiles.data";

test.describe("Files: course attachments", () => {
  let courseId: string;

  test.beforeEach(async ({ adminApiClient }) => {
    courseId = await adminApiClient.courses.createCourseId(newPublishedCourse());
  });

  test.afterEach(async ({ adminApiClient }) => {
    await adminApiClient.courses.deleteCourse(courseId);
  });

  test.describe("Admin", () => {
    test.use({ userRole: "admin" });

    test.beforeEach(async ({ pages }) => {
      await pages.adminCoursePage.openAdminCoursePage(courseId);
    });

    test("FL-001 should upload a course file", { tag: ["@admin", "@files", "@smoke"] }, async ({ pages }) => {
      const file = createTextFile();

      await test.step("Upload file on admin course page", async () => {
        await pages.adminCoursePage.uploadCourseFile(file);
      });

      await test.step("File is listed and input is cleared", async () => {
        await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(file.name)).toBeVisible();
        await expect(pages.adminCoursePage.locators.fileInputLocator).toHaveValue("");
        await expect(pages.adminCoursePage.locators.fileUploadAlertLocator).toBeHidden();
      });
    });

    test(
      "FL-002 should download the uploaded file with the same content",
      { tag: ["@admin", "@files", "@regression"] },
      async ({ pages }) => {
        const file = createTextFile();

        await test.step("Upload file on admin course page", async () => {
          await pages.adminCoursePage.uploadCourseFile(file);
          await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(file.name)).toBeVisible();
        });

        await test.step("Downloaded file has expected name and content", async () => {
          const download = await pages.adminCoursePage.downloadCourseFileByName(file.name);
          expect(download.suggestedFilename()).toBe(file.name);
          expect(await readFile(await download.path())).toEqual(file.content);
        });
      },
    );

    test.describe("Allowed files", () => {
      for (const { testId, suffix, createFile } of allowedFileCases) {
        test(
          `FL-003.${testId} should accept a file ${suffix}`,
          { tag: ["@admin", "@files", "@regression"] },
          async ({ pages }) => {
            const file = createFile();

            await test.step("Upload file on admin course page", async () => {
              await pages.adminCoursePage.uploadCourseFile(file);
            });

            await test.step("File is listed", async () => {
              await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(file.name)).toBeVisible();
              await expect(pages.adminCoursePage.locators.fileUploadAlertLocator).toBeHidden();
            });
          },
        );
      }
    });

    test.describe("Rejected files", () => {
      for (const { testId, suffix, message, createFile } of rejectedFileCases) {
        test(
          `FL-004.${testId} should reject a file ${suffix}`,
          { tag: ["@admin", "@files", "@regression"] },
          async ({ pages }) => {
            const file = createFile();

            await test.step("Upload file on admin course page", async () => {
              await pages.adminCoursePage.uploadCourseFile(file);
            });

            await test.step("Error is shown and file is not listed", async () => {
              await expect(pages.adminCoursePage.locators.fileUploadAlertLocator).toHaveText(message);
              await expect(pages.adminCoursePage.locators.fileItemsLocator).toHaveCount(0);
            });
          },
        );
      }
    });

    test(
      "FL-005 should delete a course file",
      { tag: ["@admin", "@files", "@regression"] },
      async ({ pages, adminApiClient }) => {
        const file = createTextFile();
        await adminApiClient.attachments.uploadAttachmentId(courseId, file);

        await test.step("Delete file on admin course page", async () => {
          await pages.adminCoursePage.reloadAdminCoursePage();
          await pages.adminCoursePage.deleteCourseFileByName(file.name);
        });

        await test.step("File is removed from list", async () => {
          await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(file.name)).toBeHidden();
          await expect(pages.adminCoursePage.locators.fileItemsLocator).toHaveCount(0);
        });
      },
    );
  });

  test.describe("Student", () => {
    test.use({ userRole: "existingStudent" });

    test(
      "FL-006 should let enrolled student download file with the same content",
      { tag: ["@student", "@files", "@regression"] },
      async ({ pages, adminApiClient, apiClient }) => {
        const file = createTextFile();
        const chapterId = await adminApiClient.chapters.createChapterId(courseId, newPublishedChapter());
        await adminApiClient.attachments.uploadAttachmentId(courseId, file);
        const response = await apiClient.courses.enrollCourse(courseId);
        await expect(response, "Enroll student via API failed").toBeOK();

        await test.step("Download file from lesson", async () => {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          const download = await pages.lessonPage.downloadCourseFileByName(file.name);

          expect(download.suggestedFilename()).toBe(file.name);
          expect(await readFile(await download.path())).toEqual(file.content);
        });
      },
    );
  });
});
