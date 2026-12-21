import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class ExerciseCardComponentLocators extends BaseLocator {
  readonly exercisesPanelLocator: Locator = this.page.getByRole("tabpanel", {
    name: "Вправи",
  });
  readonly exerciseCardsLocator: Locator = this.exercisesPanelLocator.getByRole("article");

  getExerciseCardLocatorByTitle = (title: string) =>
    this.exerciseCardsLocator.filter({
      has: this.page.getByRole("heading", { name: title, exact: true }),
    });

  getQuizOptionLocatorByCard = (exerciseCard: Locator, option: string) =>
    exerciseCard.getByRole("radio", { name: option, exact: true });
  getCheckAnswerButtonLocatorByCard = (exerciseCard: Locator) =>
    exerciseCard.getByRole("button", { name: "Перевірити відповідь" });

  getCodeInputLocatorByCard = (exerciseCard: Locator) =>
    exerciseCard.getByRole("textbox", { name: "JavaScript" });
  getRunTestsButtonLocatorByCard = (exerciseCard: Locator) =>
    exerciseCard.getByRole("button", { name: "Запустити тести" });

  getResultStatusLocatorByCard = (exerciseCard: Locator) => exerciseCard.getByRole("status");
  getErrorAlertLocatorByCard = (exerciseCard: Locator) => exerciseCard.getByRole("alert");
  getPassedBadgeLocatorByCard = (exerciseCard: Locator) => exerciseCard.getByText("✓ Виконано");
}
