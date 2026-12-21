import type { ChapterData } from "@interfaces/ChapterInterface.interface";
import { BaseComponent } from "@components/BaseComponent";
import { ChapterFormComponentLocators } from "./ChapterFormLocators";

export class ChapterFormComponent extends BaseComponent {
  readonly locators = new ChapterFormComponentLocators(this.page);

  // The new chapter form on the course page has no notes field
  async fillChapterForm(chapterData: ChapterData) {
    await this.locators.titleInputLocator.fill(chapterData.title);
    if (chapterData.notes !== undefined) {
      await this.locators.notesInputLocator.fill(chapterData.notes);
    }
    await this.locators.publishedCheckboxLocator.setChecked(chapterData.published);
  }

  async createChapter(chapterData: ChapterData) {
    await this.fillChapterForm({
      title: chapterData.title,
      published: chapterData.published,
    });
    await this.locators.createButtonLocator.click();
  }

  async saveChapter(chapterData: ChapterData) {
    await this.fillChapterForm(chapterData);
    await this.locators.saveButtonLocator.click();
  }
}
