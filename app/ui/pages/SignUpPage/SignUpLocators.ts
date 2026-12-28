import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class SignUpPageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    name: "Створити обліковий запис",
  });

  readonly nameInputLocator: Locator = this.page.getByLabel("Ім’я", {
    exact: true,
  });

  readonly emailInputLocator: Locator = this.page.getByLabel("Email", {
    exact: true,
  });

  readonly passwordInputLocator: Locator = this.page.getByLabel("Пароль", {
    exact: true,
  });

  readonly submitButtonLocator: Locator = this.page.getByRole("button", {
    name: "Зареєструватися",
  });

  readonly errorAlertLocator: Locator = this.page.getByRole("main").getByRole("alert");
}
