import type { CourseData } from "@interfaces/CourseInterface.interface";
import { BaseComponent } from "@components/BaseComponent";
import { CourseFormComponentLocators } from "./CourseFormLocators";

export class CourseFormComponent extends BaseComponent {
  readonly locators = new CourseFormComponentLocators(this.page);

  async fillCourseForm(courseData: CourseData) {
    await this.locators.titleInputLocator.fill(courseData.title);
    await this.locators.descriptionInputLocator.fill(courseData.description);
    await this.locators.categoryInputLocator.fill(courseData.category);
    await this.locators.publishedCheckboxLocator.setChecked(courseData.published);
  }

  async createCourse(courseData: CourseData) {
    await this.fillCourseForm(courseData);
    await this.locators.createButtonLocator.click();
  }

  async saveCourse(courseData: CourseData) {
    await this.fillCourseForm(courseData);
    await this.locators.saveButtonLocator.click();
  }
}
