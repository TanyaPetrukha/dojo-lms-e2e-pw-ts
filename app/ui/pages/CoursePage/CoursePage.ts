import { BasePage } from "@pages/BasePage";
import { CoursePageLocators } from "./CourseLocators";

export class CoursePage extends BasePage {
  readonly locators = new CoursePageLocators(this.page);

  async openCoursePage(courseId: string) {
    await this.page.goto(`/courses/${courseId}`);
  }

  async enrollInCourse() {
    await this.locators.enrollButtonLocator.click();
  }
}
