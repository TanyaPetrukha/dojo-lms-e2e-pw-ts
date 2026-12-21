import { BasePage } from "@pages/BasePage";
import { SignInPageLocators } from "./SignInLocators";

export class SignInPage extends BasePage {
  readonly locators = new SignInPageLocators(this.page);

  async openSignInPage() {
    await this.page.goto("/sign-in");
  }

  async signIn(email: string, password: string) {
    await this.locators.emailInputLocator.fill(email);
    await this.locators.passwordInputLocator.fill(password);

    const responsePromise = this.page.waitForResponse(
      (response) => response.url().includes("/api/auth/sign-in") && response.request().method() === "POST",
    );
    await this.locators.submitButtonLocator.click();

    return responsePromise;
  }
}
