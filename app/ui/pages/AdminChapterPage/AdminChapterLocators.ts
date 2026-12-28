import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class AdminChapterPageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    level: 1,
  });

  readonly deleteButtonLocator: Locator = this.page.getByRole("button", {
    name: "Видалити розділ",
  });

  readonly chapterFormLocator: Locator = this.page.locator("form").filter({
    has: this.page.getByLabel("Назва розділу"),
  });

  readonly titleInputLocator: Locator = this.chapterFormLocator.getByLabel("Назва розділу");
  readonly notesInputLocator: Locator = this.chapterFormLocator.getByLabel("Конспект (Markdown)");

  readonly publishedCheckboxLocator: Locator = this.chapterFormLocator.getByRole("checkbox", {
    name: "Опубліковано",
  });

  readonly saveButtonLocator: Locator = this.chapterFormLocator.getByRole("button", {
    name: "Зберегти розділ",
  });

  readonly successStatusLocator: Locator = this.chapterFormLocator.getByRole("status");
}
