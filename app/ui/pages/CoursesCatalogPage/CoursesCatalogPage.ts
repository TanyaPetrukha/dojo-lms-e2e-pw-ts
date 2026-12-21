import { BasePage } from "@pages/BasePage";
import { CoursesCatalogPageLocators } from "./CoursesCatalogLocators";

export class CoursesCatalogPage extends BasePage {
  readonly locators = new CoursesCatalogPageLocators(this.page);

  async openCoursesCatalogPage() {
    await this.page.goto("/courses");
  }

  async searchCourses(query: string) {
    await this.locators.searchInputLocator.fill(query);
    await this.locators.findButtonLocator.click();
  }

  async filterByCategory(category: string) {
    await this.locators.categorySelectLocator.selectOption(category);
    await this.locators.findButtonLocator.click();
  }

  getCourseCardByTitle(title: string) {
    return this.locators.getCourseCardLocatorByTitle(title);
  }
}
