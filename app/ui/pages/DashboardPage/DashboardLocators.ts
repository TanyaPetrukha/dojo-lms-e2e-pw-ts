import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class DashboardPageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    name: "Моє навчання",
  });

  readonly courseCardsLocator: Locator = this.page.getByRole("main").getByRole("article");
  readonly emptyStateLocator: Locator = this.page.getByText("Ви ще не записані на курси.");

  getContinueLinkLocatorByCourseCard = (courseCardLocator: Locator) =>
    courseCardLocator.getByRole("link", { name: "Продовжити →" });

  getStatusBadgeLocatorByCourseCard = (courseCardLocator: Locator) =>
    courseCardLocator.getByText(/^(Завершено|У процесі)$/);

  getProgressBarLocatorByCourseCard = (courseCardLocator: Locator) =>
    courseCardLocator.getByRole("progressbar");
}
