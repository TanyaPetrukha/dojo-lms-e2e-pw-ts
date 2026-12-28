import fs from "fs";
import { expect, test } from "@fixtures/fixtures";
import {
  allowedFileCases,
  newPublishedChapter,
  newPublishedCourse,
  rejectedFileCases,
  sampleFileName,
  sampleFilePath,
} from "./courseFiles.data";

test.describe("Files: course attachments", () => {
  let courseId: string;

  test.beforeEach(async ({ adminApiClient }) => {
    const createdCourse = await adminApiClient.courses.createCourse(newPublishedCourse(), {
      failOnStatusCode: true,
    });
    courseId = createdCourse.id;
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
      await test.step("Upload file on admin course page", async () => {
        await pages.adminCoursePage.uploadCourseFile(sampleFilePath);
      });

      await test.step("File is listed and input is cleared", async () => {
        await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(sampleFileName)).toBeVisible();
        await expect(pages.adminCoursePage.locators.fileInputLocator).toHaveValue("");
        await expect(pages.adminCoursePage.locators.fileUploadAlertLocator).toBeHidden();
      });
    });

    test(
      "FL-002 should download the uploaded file with the same content",
      { tag: ["@admin", "@files", "@regression"] },
      async ({ pages }) => {
        await test.step("Upload file on admin course page", async () => {
          await pages.adminCoursePage.uploadCourseFile(sampleFilePath);
          await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(sampleFileName)).toBeVisible();
        });

        await test.step("Downloaded file has expected name and content", async () => {
          const download = await pages.adminCoursePage.downloadCourseFileByName(sampleFileName);
          expect(download.suggestedFilename()).toBe(sampleFileName);

          const downloadPath = await download.path();
          const downloadedContent = fs.readFileSync(downloadPath);

          expect(downloadedContent).toEqual(fs.readFileSync(sampleFilePath));
        });
      },
    );

    test.describe("Allowed files", () => {
      for (const { testId, suffix, fileName, file } of allowedFileCases) {
        test(
          `FL-003.${testId} should accept a file ${suffix}`,
          { tag: ["@admin", "@files", "@regression"] },
          async ({ pages }) => {
            await test.step("Upload file on admin course page", async () => {
              await pages.adminCoursePage.uploadCourseFile(file);
            });

            await test.step("File is listed", async () => {
              await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(fileName)).toBeVisible();
              await expect(pages.adminCoursePage.locators.fileUploadAlertLocator).toBeHidden();
            });
          },
        );
      }
    });

    test.describe("Rejected files", () => {
      for (const { testId, suffix, message, file } of rejectedFileCases) {
        test(
          `FL-004.${testId} should reject a file ${suffix}`,
          { tag: ["@admin", "@files", "@regression"] },
          async ({ pages }) => {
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
        await adminApiClient.attachments.uploadAttachment(courseId, sampleFilePath, {
          failOnStatusCode: true,
        });

        await test.step("Delete file on admin course page", async () => {
          await pages.adminCoursePage.reloadAdminCoursePage();
          await pages.adminCoursePage.deleteCourseFileByName(sampleFileName);
        });

        await test.step("File is removed from list", async () => {
          await expect(pages.adminCoursePage.locators.getFileLinkLocatorByName(sampleFileName)).toBeHidden();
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
        const { id: chapterId } = await adminApiClient.chapters.createChapter(
          courseId,
          newPublishedChapter(),
          { failOnStatusCode: true },
        );
        await adminApiClient.attachments.uploadAttachment(courseId, sampleFilePath, {
          failOnStatusCode: true,
        });

        const response = await apiClient.courses.enrollCourse(courseId);
        await expect(response, "Enroll student via API failed").toBeOK();

        await test.step("Download file from lesson", async () => {
          await pages.lessonPage.openLessonPage(courseId, chapterId);
          const download = await pages.lessonPage.downloadCourseFileByName(sampleFileName);

          expect(download.suggestedFilename()).toBe(sampleFileName);

          const downloadPath = await download.path();
          const downloadedContent = fs.readFileSync(downloadPath);

          expect(downloadedContent).toEqual(fs.readFileSync(sampleFilePath));
        });
      },
    );
  });
});
