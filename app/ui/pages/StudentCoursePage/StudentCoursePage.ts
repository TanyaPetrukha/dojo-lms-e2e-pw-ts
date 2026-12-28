import { BasePage } from "@pages/BasePage";
import { StudentCoursePageLocators } from "./StudentCourseLocators";

export class StudentCoursePage extends BasePage {
  readonly locators = new StudentCoursePageLocators(this.page);

  async openStudentCoursePage(courseId: string) {
    await this.page.goto(`/courses/${courseId}`);
  }

  async enrollInCourse() {
    await this.locators.enrollButtonLocator.click();
  }
}
