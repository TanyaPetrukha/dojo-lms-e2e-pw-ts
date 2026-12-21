import { BaseComponent } from "@components/BaseComponent";
import { HeaderComponentLocators } from "./HeaderLocators";

export class HeaderComponent extends BaseComponent {
  readonly locators = new HeaderComponentLocators(this.page);

  getUserName(name: string) {
    return this.locators.navigationLocator.getByText(name);
  }

  async logout() {
    await this.locators.logoutButtonLocator.click();
  }
}
