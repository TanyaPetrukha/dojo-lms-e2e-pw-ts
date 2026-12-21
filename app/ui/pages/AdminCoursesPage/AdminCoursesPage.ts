import { CourseFormComponent } from "@components/CourseForm/CourseFormComponent";
import { BasePage } from "@pages/BasePage";
import { AdminCoursesPageLocators } from "./AdminCoursesLocators";

export class AdminCoursesPage extends BasePage {
  readonly locators = new AdminCoursesPageLocators(this.page);
  readonly courseForm = new CourseFormComponent(this.page);

  async openAdminCoursesPage() {
    await this.page.goto("/admin/courses");
  }

  getCourseItemByTitle(title: string) {
    return this.locators.getCourseItemLocatorByTitle(title);
  }
}
