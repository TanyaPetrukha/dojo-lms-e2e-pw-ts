import { ExerciseCardComponent } from "@components/ExerciseCard/ExerciseCardComponent";
import { BasePage } from "@pages/BasePage";
import { LessonPageLocators } from "./LessonLocators";

export class LessonPage extends BasePage {
  readonly locators = new LessonPageLocators(this.page);
  readonly exerciseCard = new ExerciseCardComponent(this.page);

  async openLessonPage(courseId: string, chapterId: string) {
    await this.page.goto(`/learn/${courseId}/${chapterId}`);
  }

  // After reload the lesson opens on the notes tab again
  async openExercisesTab() {
    await this.locators.exercisesTabLocator.click();
  }

  async reloadLessonPage() {
    await this.page.reload();
  }

  async markChapterAsRead() {
    await this.locators.markAsReadButtonLocator.click();
  }

  async unmarkChapterAsRead() {
    await this.locators.unmarkAsReadButtonLocator.click();
  }

  async openHomeworkTab() {
    await this.locators.homeworkTabLocator.click();
  }

  getHomeworkText(text: string) {
    return this.locators.getHomeworkTextLocator(text);
  }

  async submitHomework(answer: string) {
    await this.locators.homeworkAnswerInputLocator.fill(answer);
    await this.locators.submitHomeworkButtonLocator.click();
  }

  async resubmitHomework(answer: string) {
    await this.locators.homeworkAnswerInputLocator.fill(answer);
    await this.locators.resubmitHomeworkButtonLocator.click();
  }

  async goToNextChapter() {
    await this.locators.nextChapterLinkLocator.click();
  }

  async goToPreviousChapter() {
    await this.locators.previousChapterLinkLocator.click();
  }

  async downloadCourseFileByName(fileName: string) {
    const downloadPromise = this.page.waitForEvent("download");
    await this.locators.getCourseFileLinkLocatorByName(fileName).click();
    return downloadPromise;
  }
}
