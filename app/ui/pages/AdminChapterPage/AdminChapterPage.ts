import { ChapterFormComponent } from "@components/ChapterForm/ChapterFormComponent";
import { BasePage } from "@pages/BasePage";
import { AdminChapterPageLocators } from "./AdminChapterLocators";

export class AdminChapterPage extends BasePage {
  readonly locators = new AdminChapterPageLocators(this.page);
  readonly chapterForm = new ChapterFormComponent(this.page);

  async openAdminChapterPage(courseId: string, chapterId: string) {
    await this.page.goto(`/admin/courses/${courseId}/chapters/${chapterId}`);
  }

  async deleteChapter() {
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.locators.deleteButtonLocator.click();
  }
}
