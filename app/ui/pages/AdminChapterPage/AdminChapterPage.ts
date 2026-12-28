import type { ChapterData } from "@interfaces/ChapterInterface";
import { BasePage } from "@pages/BasePage";
import { AdminChapterPageLocators } from "./AdminChapterLocators";

export class AdminChapterPage extends BasePage {
  readonly locators = new AdminChapterPageLocators(this.page);

  async openAdminChapterPage(courseId: string, chapterId: string) {
    await this.page.goto(`/admin/courses/${courseId}/chapters/${chapterId}`);
  }

  async deleteChapter() {
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.locators.deleteButtonLocator.click();
  }

  async saveChapter(chapterData: ChapterData) {
    await this.locators.titleInputLocator.fill(chapterData.title);
    await this.locators.notesInputLocator.fill(chapterData.notes);
    await this.locators.publishedCheckboxLocator.setChecked(chapterData.published);
    await this.locators.saveButtonLocator.click();
  }
}
