import { BasePage } from "@pages/BasePage";
import { LessonPageLocators } from "./LessonLocators";

export class LessonPage extends BasePage {
  readonly locators = new LessonPageLocators(this.page);

  async openLessonPage(courseId: string, chapterId: string) {
    await this.page.goto(`/learn/${courseId}/${chapterId}`);
  }

  // After reload the lesson opens on the notes tab again
  async openExercisesTab() {
    await this.locators.exercisesTabLocator.click();
  }

  getExerciseCardByTitle(title: string) {
    return this.locators.getExerciseCardLocatorByTitle(title);
  }

  getQuizOptionByTitle(title: string, option: string) {
    return this.locators.getQuizOptionLocatorByCard(this.getExerciseCardByTitle(title), option);
  }

  getCheckAnswerButtonByTitle(title: string) {
    return this.locators.getCheckAnswerButtonLocatorByCard(this.getExerciseCardByTitle(title));
  }

  getCodeInputByTitle(title: string) {
    return this.locators.getCodeInputLocatorByCard(this.getExerciseCardByTitle(title));
  }

  getRunTestsButtonByTitle(title: string) {
    return this.locators.getRunTestsButtonLocatorByCard(this.getExerciseCardByTitle(title));
  }

  getErrorAlertByTitle(title: string) {
    return this.locators.getErrorAlertLocatorByCard(this.getExerciseCardByTitle(title));
  }

  getResultStatusByTitle(title: string) {
    return this.locators.getResultStatusLocatorByCard(this.getExerciseCardByTitle(title));
  }

  getPassedBadgeByTitle(title: string) {
    return this.locators.getPassedBadgeLocatorByCard(this.getExerciseCardByTitle(title));
  }

  async selectQuizOption(title: string, option: string) {
    await this.getQuizOptionByTitle(title, option).check();
  }

  async checkQuizAnswer(title: string) {
    await this.getCheckAnswerButtonByTitle(title).click();
  }

  async answerQuiz(title: string, option: string) {
    await this.selectQuizOption(title, option);
    await this.checkQuizAnswer(title);
  }

  async fillCode(title: string, code: string) {
    await this.getCodeInputByTitle(title).fill(code);
  }

  async runCodeTests(title: string) {
    await this.getRunTestsButtonByTitle(title).click();
  }

  async solveCodeExercise(title: string, code: string) {
    await this.fillCode(title, code);
    await this.runCodeTests(title);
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
