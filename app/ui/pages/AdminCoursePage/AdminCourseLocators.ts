import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class AdminCoursePageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    level: 1,
  });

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

  readonly newChapterFormLocator: Locator = this.page.locator("form").filter({
    has: this.page.getByLabel("Назва розділу"),
  });

  readonly chapterTitleInputLocator: Locator = this.newChapterFormLocator.getByLabel("Назва розділу");

  readonly chapterPublishedCheckboxLocator: Locator = this.newChapterFormLocator.getByRole("checkbox", {
    name: "Опубліковано",
  });

  readonly createChapterButtonLocator: Locator = this.newChapterFormLocator.getByRole("button", {
    name: "Створити розділ",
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

  getRevokeAccessButtonLocatorByParticipant = (participantLocator: Locator) =>
    participantLocator.getByRole("button", { name: "Відкликати доступ" });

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

  getDecisionSelectLocatorBySubmission = (submissionLocator: Locator) =>
    submissionLocator.getByRole("combobox", { name: "Рішення" });

  getCommentInputLocatorBySubmission = (submissionLocator: Locator) =>
    submissionLocator.getByRole("textbox", { name: "Коментар" });

  getSaveReviewButtonLocatorBySubmission = (submissionLocator: Locator) =>
    submissionLocator.getByRole("button", { name: "Зберегти перевірку" });

  getReviewAlertLocatorBySubmission = (submissionLocator: Locator) => submissionLocator.getByRole("alert");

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

  getDeleteFileButtonLocatorByFileItem = (fileItemLocator: Locator) =>
    fileItemLocator.getByRole("button", { name: "Видалити файл" });
}
