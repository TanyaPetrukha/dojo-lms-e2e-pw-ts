import { HeaderComponent } from "@components/Header/HeaderComponent";
import { BasePage } from "@pages/BasePage";
import { DashboardPageLocators } from "./DashboardLocators";

export class DashboardPage extends BasePage {
  readonly locators = new DashboardPageLocators(this.page);
  readonly header = new HeaderComponent(this.page);

  async openDashboardPage() {
    await this.page.goto("/dashboard");
  }

  async reloadDashboardPage() {
    await this.page.reload();
  }

  getGreetingByUserName(name: string) {
    return this.page.getByText(`Вітаємо, ${name}.`);
  }

  getCourseCardByTitle(title: string) {
    return this.locators.courseCardsLocator.filter({
      has: this.page.getByRole("heading", { name: title, exact: true }),
    });
  }

  getCourseStatusBadgeByTitle(title: string) {
    return this.locators.getStatusBadgeLocatorByCourseCard(this.getCourseCardByTitle(title));
  }

  getCourseProgressBarByTitle(title: string) {
    return this.locators.getProgressBarLocatorByCourseCard(this.getCourseCardByTitle(title));
  }

  async continueCourseByTitle(title: string) {
    const courseCardLocator = this.getCourseCardByTitle(title);
    await this.locators.getContinueLinkLocatorByCourseCard(courseCardLocator).click();
  }
}
