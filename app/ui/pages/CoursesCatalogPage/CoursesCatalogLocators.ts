import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class CoursesCatalogPageLocators extends BaseLocator {
  readonly searchInputLocator: Locator = this.page.getByRole("searchbox", {
    name: "Пошук",
  });

  readonly categorySelectLocator: Locator = this.page.getByRole("combobox", {
    name: "Категорія",
  });

  readonly findButtonLocator: Locator = this.page.getByRole("button", {
    name: "Знайти",
  });

  readonly courseCardsLocator: Locator = this.page.getByRole("article");
  readonly emptyStateLocator: Locator = this.page.getByText("Курсів не знайдено. Спробуйте інший запит.");

  getCourseCardLocatorByTitle = (title: string) =>
    this.courseCardsLocator.filter({
      has: this.page.getByRole("heading", { name: title, exact: true }),
    });
}
