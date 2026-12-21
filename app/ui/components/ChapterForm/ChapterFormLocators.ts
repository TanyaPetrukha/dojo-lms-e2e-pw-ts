import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class ChapterFormComponentLocators extends BaseLocator {
  readonly formLocator: Locator = this.page.locator("form").filter({
    has: this.page.getByLabel("Назва розділу"),
  });

  readonly titleInputLocator: Locator = this.formLocator.getByLabel("Назва розділу");
  readonly notesInputLocator: Locator = this.formLocator.getByLabel("Конспект (Markdown)");
  readonly publishedCheckboxLocator: Locator = this.formLocator.getByRole("checkbox", {
    name: "Опубліковано",
  });

  readonly createButtonLocator: Locator = this.formLocator.getByRole("button", {
    name: "Створити розділ",
  });
  readonly saveButtonLocator: Locator = this.formLocator.getByRole("button", {
    name: "Зберегти розділ",
  });
  readonly successStatusLocator: Locator = this.formLocator.getByRole("status");
}
