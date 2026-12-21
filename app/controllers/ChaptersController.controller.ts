import { BaseController } from "./BaseController.controller";
import type { ChapterData, ChapterIdResponse } from "@interfaces/ChapterInterface.interface";

export class ChaptersController extends BaseController {
  async createChapter(courseId: string, chapterData: ChapterData) {
    const response = await this.request.post(`/api/courses/${courseId}/chapters`, { data: chapterData });
    return response;
  }

  async createChapterId(courseId: string, chapterData: ChapterData) {
    const response = await this.createChapter(courseId, chapterData);
    if (response.status() !== 201) {
      throw new Error(`Create chapter failed: ${response.status()} ${await response.text()}`);
    }
    const { id } = (await response.json()) as ChapterIdResponse;
    return id;
  }
}
