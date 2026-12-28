import { CourseFormComponent } from "@components/CourseForm/CourseFormComponent";
import { BasePage } from "@pages/BasePage";
import { CoursesManagementPageLocators } from "./CoursesManagementLocators";

export class CoursesManagementPage extends BasePage {
  readonly locators = new CoursesManagementPageLocators(this.page);
  readonly courseForm = new CourseFormComponent(this.page);

  async openCoursesManagementPage() {
    await this.page.goto("/admin/courses");
  }

  getCourseItemByTitle(title: string) {
    return this.locators.getCourseItemLocatorByTitle(title);
  }
}
