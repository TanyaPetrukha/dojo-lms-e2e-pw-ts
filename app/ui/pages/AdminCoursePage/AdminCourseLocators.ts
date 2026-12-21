import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class AdminCoursePageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    level: 1,
  });
  // Scoped to main: the header nav has a link with the same name
  readonly backLinkLocator: Locator = this.page
    .getByRole("main")
    .getByRole("link", { name: "Керування курсами" });
  readonly deleteButtonLocator: Locator = this.page.getByRole("button", {
    name: "Видалити курс",
  });

  readonly chaptersSectionLocator: Locator = this.page.locator("section.panel").filter({
    has: this.page.getByRole("heading", { name: "Розділи", exact: true }),
  });
  readonly chapterLinksLocator: Locator = this.chaptersSectionLocator.getByRole("list").getByRole("link");
  readonly newChapterToggleLocator: Locator = this.chaptersSectionLocator.getByText("Новий розділ");
  getChapterLinkLocatorByTitle = (title: string) =>
    this.chaptersSectionLocator.getByRole("list").getByRole("link", { name: title, exact: true });
  getMoveChapterUpButtonLocatorByTitle = (title: string) =>
    this.chaptersSectionLocator.getByRole("button", {
      name: `↑ ${title}`,
      exact: true,
    });

  readonly participantsHeadingLocator: Locator = this.page.getByRole("heading", {
    name: /^Учасники \(\d+\)$/,
  });
  readonly participantsSectionLocator: Locator = this.page
    .locator("section.panel")
    .filter({ has: this.participantsHeadingLocator });
  readonly studentEmailInputLocator: Locator = this.participantsSectionLocator.getByLabel("Email студента");
  readonly addStudentButtonLocator: Locator = this.participantsSectionLocator.getByRole("button", {
    name: "Додати учасника",
  });
  readonly participantsStatusLocator: Locator = this.participantsSectionLocator.getByRole("status");
  readonly participantsErrorAlertLocator: Locator = this.participantsSectionLocator.getByRole("alert");
  readonly participantItemsLocator: Locator = this.participantsSectionLocator
    .getByRole("list")
    .getByRole("listitem");
  getParticipantItemLocatorByEmail = (email: string) =>
    this.participantItemsLocator.filter({
      has: this.page.getByText(email, { exact: true }),
    });
  getRevokeAccessButtonLocatorByParticipant = (participant: Locator) =>
    participant.getByRole("button", { name: "Відкликати доступ" });

  readonly homeworkSectionLocator: Locator = this.page.locator("section.panel").filter({
    has: this.page.getByRole("heading", {
      name: "Домашні роботи",
      exact: true,
    }),
  });
  readonly submissionsLocator: Locator = this.homeworkSectionLocator.getByRole("group");
  getSubmissionSummaryLocatorByStudentAndChapter = (studentName: string, chapterTitle: string) =>
    this.homeworkSectionLocator
      .locator("summary")
      .filter({ hasText: studentName })
      .filter({ hasText: chapterTitle });
  getSubmissionLocatorByStudentAndChapter = (studentName: string, chapterTitle: string) =>
    this.submissionsLocator.filter({
      has: this.page.locator("summary").filter({ hasText: studentName }).filter({ hasText: chapterTitle }),
    });
  getDecisionSelectLocatorBySubmission = (submission: Locator) =>
    submission.getByRole("combobox", { name: "Рішення" });
  getCommentInputLocatorBySubmission = (submission: Locator) =>
    submission.getByRole("textbox", { name: "Коментар" });
  getSaveReviewButtonLocatorBySubmission = (submission: Locator) =>
    submission.getByRole("button", { name: "Зберегти перевірку" });
  getReviewAlertLocatorBySubmission = (submission: Locator) => submission.getByRole("alert");

  readonly attachmentsSectionLocator: Locator = this.page.locator("section.panel").filter({
    has: this.page.getByRole("heading", {
      name: "Матеріали курсу",
      exact: true,
    }),
  });
  readonly fileInputLocator: Locator = this.attachmentsSectionLocator.getByLabel("Файл");
  readonly addFileButtonLocator: Locator = this.attachmentsSectionLocator.getByRole("button", {
    name: "Додати файл",
  });
  readonly fileUploadAlertLocator: Locator = this.attachmentsSectionLocator.getByRole("alert");
  readonly fileItemsLocator: Locator = this.attachmentsSectionLocator.getByRole("list").getByRole("listitem");
  getFileLinkLocatorByName = (fileName: string) =>
    this.fileItemsLocator.getByRole("link", { name: fileName, exact: true });
  getFileItemLocatorByName = (fileName: string) =>
    this.fileItemsLocator.filter({
      has: this.page.getByRole("link", { name: fileName, exact: true }),
    });
  getDeleteFileButtonLocatorByFileItem = (fileItem: Locator) =>
    fileItem.getByRole("button", { name: "Видалити файл" });
}
