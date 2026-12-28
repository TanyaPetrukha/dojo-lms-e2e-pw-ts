import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class HeaderComponentLocators extends BaseLocator {
  readonly navigationLocator: Locator = this.page.getByRole("navigation", {
    name: "Головна навігація",
  });

  readonly adminCoursesLinkLocator: Locator = this.navigationLocator.getByRole("link", {
    name: "Керування курсами",
  });

  readonly logoutButtonLocator: Locator = this.navigationLocator.getByRole("button", {
    name: "Вийти",
  });

  readonly signInLinkLocator: Locator = this.navigationLocator.getByRole("link", {
    name: "Увійти",
  });
}
