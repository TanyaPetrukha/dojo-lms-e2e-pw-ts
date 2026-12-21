import type { AttachmentFile } from "@interfaces/AttachmentInterface.interface";
import type { ChapterData } from "@interfaces/ChapterInterface.interface";
import type { HomeworkReview } from "@interfaces/HomeworkInterface.interface";
import { ChapterFormComponent } from "@components/ChapterForm/ChapterFormComponent";
import { CourseFormComponent } from "@components/CourseForm/CourseFormComponent";
import { BasePage } from "@pages/BasePage";
import { AdminCoursePageLocators } from "./AdminCourseLocators";

export class AdminCoursePage extends BasePage {
  readonly locators = new AdminCoursePageLocators(this.page);
  readonly courseForm = new CourseFormComponent(this.page);
  readonly chapterForm = new ChapterFormComponent(this.page);

  async openAdminCoursePage(courseId: string) {
    await this.page.goto(`/admin/courses/${courseId}`);
  }

  getCourseIdFromUrl() {
    return new URL(this.page.url()).pathname.split("/").pop()!;
  }

  async deleteCourse() {
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.locators.deleteButtonLocator.click();
  }

  async createChapter(chapterData: ChapterData) {
    await this.locators.newChapterToggleLocator.click();
    await this.chapterForm.createChapter(chapterData);
  }

  async moveChapterUpByTitle(title: string) {
    await this.locators.getMoveChapterUpButtonLocatorByTitle(title).click();
  }

  async addStudentByEmail(email: string) {
    await this.locators.studentEmailInputLocator.fill(email);
    await this.locators.addStudentButtonLocator.click();
  }

  async revokeAccessByEmail(email: string) {
    const participantLocator = this.locators.getParticipantItemLocatorByEmail(email);
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.locators.getRevokeAccessButtonLocatorByParticipant(participantLocator).click();
  }

  getSubmission(studentName: string, chapterTitle: string) {
    return this.locators.getSubmissionLocatorByStudentAndChapter(studentName, chapterTitle);
  }

  getSubmissionSummary(studentName: string, chapterTitle: string) {
    return this.locators.getSubmissionSummaryLocatorByStudentAndChapter(studentName, chapterTitle);
  }

  getReviewAlert(studentName: string, chapterTitle: string) {
    return this.locators.getReviewAlertLocatorBySubmission(this.getSubmission(studentName, chapterTitle));
  }

  // Submissions are collapsed after the page is opened
  async openSubmission(studentName: string, chapterTitle: string) {
    await this.getSubmissionSummary(studentName, chapterTitle).click();
  }

  async reviewHomework(studentName: string, chapterTitle: string, review: HomeworkReview) {
    const submissionLocator = this.getSubmission(studentName, chapterTitle);
    await this.openSubmission(studentName, chapterTitle);
    await this.locators.getDecisionSelectLocatorBySubmission(submissionLocator).selectOption(review.status);
    await this.locators.getCommentInputLocatorBySubmission(submissionLocator).fill(review.feedback);
    await this.locators.getSaveReviewButtonLocatorBySubmission(submissionLocator).click();
  }

  async uploadCourseFile(file: AttachmentFile) {
    await this.locators.fileInputLocator.setInputFiles({
      name: file.name,
      mimeType: file.mimeType,
      buffer: file.content,
    });
    await this.locators.addFileButtonLocator.click();
  }

  async downloadCourseFileByName(fileName: string) {
    const downloadPromise = this.page.waitForEvent("download");
    await this.locators.getFileLinkLocatorByName(fileName).click();
    return downloadPromise;
  }

  async deleteCourseFileByName(fileName: string) {
    const fileItemLocator = this.locators.getFileItemLocatorByName(fileName);
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.locators.getDeleteFileButtonLocatorByFileItem(fileItemLocator).click();
  }

  async reloadAdminCoursePage() {
    await this.page.reload();
  }
}
