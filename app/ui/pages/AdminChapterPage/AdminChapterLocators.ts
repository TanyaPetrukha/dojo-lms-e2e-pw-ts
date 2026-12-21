import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class AdminChapterPageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    level: 1,
  });

  readonly backToCourseLinkLocator: Locator = this.page.getByRole("link", {
    name: "До курсу",
  });
  readonly deleteButtonLocator: Locator = this.page.getByRole("button", {
    name: "Видалити розділ",
  });
}
