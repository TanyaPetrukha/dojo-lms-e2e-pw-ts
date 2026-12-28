import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class CoursesManagementPageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    name: "Керування курсами",
  });

  readonly coursesListLocator: Locator = this.page
    .locator("section")
    .filter({ has: this.page.getByRole("heading", { name: "Усі курси" }) })
    .getByRole("list");

  getCourseItemLocatorByTitle = (title: string) =>
    this.coursesListLocator.getByRole("listitem").filter({
      has: this.page.getByRole("link", { name: title, exact: true }),
    });
}
