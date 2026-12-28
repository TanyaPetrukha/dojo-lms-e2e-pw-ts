import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class SignInPageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    name: "Увійти до навчання",
  });

  readonly emailInputLocator: Locator = this.page.getByLabel("Email", {
    exact: true,
  });

  readonly passwordInputLocator: Locator = this.page.getByLabel("Пароль", {
    exact: true,
  });

  readonly submitButtonLocator: Locator = this.page.getByRole("button", {
    name: "Увійти",
  });

  readonly errorAlertLocator: Locator = this.page.getByRole("main").getByRole("alert");
}
