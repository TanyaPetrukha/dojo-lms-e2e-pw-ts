import { BaseComponent } from "@components/BaseComponent";
import { ExerciseCardComponentLocators } from "./ExerciseCardLocators";

export class ExerciseCardComponent extends BaseComponent {
  readonly locators = new ExerciseCardComponentLocators(this.page);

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
}
