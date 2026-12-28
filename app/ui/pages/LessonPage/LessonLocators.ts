import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class LessonPageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    level: 1,
  });

  readonly notFoundHeadingLocator: Locator = this.page.getByRole("heading", {
    name: "Сторінку не знайдено",
  });

  readonly chapterNavLocator: Locator = this.page.getByRole("complementary");
  readonly chapterNavLinksLocator: Locator = this.chapterNavLocator.locator('a[href^="/learn/"]');
  readonly courseFileLinksLocator: Locator = this.chapterNavLocator.locator('a[href*="/attachments/"]');
  readonly currentChapterLinkLocator: Locator = this.chapterNavLocator.locator('[aria-current="page"]');

  getCourseFileLinkLocatorByName = (fileName: string) =>
    this.courseFileLinksLocator.filter({ hasText: fileName });

  readonly previousChapterLinkLocator: Locator = this.page.getByRole("link", {
    name: "Попередній розділ",
  });

  readonly nextChapterLinkLocator: Locator = this.page.getByRole("link", {
    name: "Наступний розділ",
  });

  readonly toResultsLinkLocator: Locator = this.page.getByRole("link", {
    name: "До результатів",
  });

  readonly markAsReadButtonLocator: Locator = this.page.getByRole("button", {
    name: "Позначити як прочитане",
  });

  readonly unmarkAsReadButtonLocator: Locator = this.page.getByRole("button", {
    name: "Скасувати позначку прочитання",
  });

  readonly chapterReadMessageLocator: Locator = this.page.getByText("Конспект прочитано");

  readonly exercisesTabLocator: Locator = this.page.getByRole("tab", {
    name: "Вправи",
  });

  readonly exercisesPanelLocator: Locator = this.page.getByRole("tabpanel", {
    name: "Вправи",
  });

  readonly exerciseCardsLocator: Locator = this.exercisesPanelLocator.getByRole("article");

  getExerciseCardLocatorByTitle = (title: string) =>
    this.exerciseCardsLocator.filter({
      has: this.page.getByRole("heading", { name: title, exact: true }),
    });

  getQuizOptionLocatorByCard = (exerciseCardLocator: Locator, option: string) =>
    exerciseCardLocator.getByRole("radio", { name: option, exact: true });

  getCheckAnswerButtonLocatorByCard = (exerciseCardLocator: Locator) =>
    exerciseCardLocator.getByRole("button", { name: "Перевірити відповідь" });

  getCodeInputLocatorByCard = (exerciseCardLocator: Locator) =>
    exerciseCardLocator.getByRole("textbox", { name: "JavaScript" });

  getRunTestsButtonLocatorByCard = (exerciseCardLocator: Locator) =>
    exerciseCardLocator.getByRole("button", { name: "Запустити тести" });

  getResultStatusLocatorByCard = (exerciseCardLocator: Locator) => exerciseCardLocator.getByRole("status");
  getErrorAlertLocatorByCard = (exerciseCardLocator: Locator) => exerciseCardLocator.getByRole("alert");
  getPassedBadgeLocatorByCard = (exerciseCardLocator: Locator) => exerciseCardLocator.getByText("✓ Виконано");

  readonly homeworkTabLocator: Locator = this.page.getByRole("tab", {
    name: "ДЗ",
  });

  readonly homeworkPanelLocator: Locator = this.page.getByRole("tabpanel", {
    name: "ДЗ",
  });

  readonly homeworkAnswerInputLocator: Locator = this.homeworkPanelLocator.getByRole("textbox", {
    name: "Відповідь або посилання",
  });

  readonly submitHomeworkButtonLocator: Locator = this.homeworkPanelLocator.getByRole("button", {
    name: "Надіслати роботу",
  });

  readonly resubmitHomeworkButtonLocator: Locator = this.homeworkPanelLocator.getByRole("button", {
    name: "Надіслати повторно",
  });

  readonly homeworkSavedStatusLocator: Locator = this.homeworkPanelLocator.getByRole("status");

  getHomeworkTextLocator = (text: string) => this.homeworkPanelLocator.getByText(text, { exact: true });
}
