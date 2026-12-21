import { BasePage } from "@pages/BasePage";
import { SignUpPageLocators } from "./SignUpLocators";

export class SignUpPage extends BasePage {
  readonly locators = new SignUpPageLocators(this.page);

  async openSignUpPage() {
    await this.page.goto("/sign-up");
  }

  async signUp(name: string, email: string, password: string) {
    await this.locators.nameInputLocator.fill(name);
    await this.locators.emailInputLocator.fill(email);
    await this.locators.passwordInputLocator.fill(password);
    await this.locators.submitButtonLocator.click();
  }

  async getFieldValidity(field: "email" | "password", rule: "typeMismatch" | "tooShort") {
    const inputLocator =
      field === "email" ? this.locators.emailInputLocator : this.locators.passwordInputLocator;
    return inputLocator.evaluate((input: HTMLInputElement, rule) => input.validity[rule], rule);
  }
}
