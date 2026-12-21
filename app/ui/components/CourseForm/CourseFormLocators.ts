import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class CourseFormComponentLocators extends BaseLocator {
  readonly formLocator: Locator = this.page.locator("form").filter({
    has: this.page.getByLabel("Назва курсу"),
  });

  readonly titleInputLocator: Locator = this.formLocator.getByLabel("Назва курсу");
  readonly descriptionInputLocator: Locator = this.formLocator.getByLabel("Опис курсу (Markdown)");
  readonly categoryInputLocator: Locator = this.formLocator.getByLabel("Категорія");
  readonly publishedCheckboxLocator: Locator = this.formLocator.getByRole("checkbox", {
    name: "Опубліковано",
  });

  readonly createButtonLocator: Locator = this.formLocator.getByRole("button", {
    name: "Створити курс",
  });
  readonly saveButtonLocator: Locator = this.formLocator.getByRole("button", {
    name: "Зберегти курс",
  });
  readonly successStatusLocator: Locator = this.formLocator.getByRole("status");
  readonly errorAlertLocator: Locator = this.formLocator.getByRole("alert");
}
