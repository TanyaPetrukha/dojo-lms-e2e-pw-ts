import { BaseController } from "./BaseController";
import type { ChapterData } from "@interfaces/ChapterInterface";
import type { RequestOptions } from "@interfaces/RequestInterface";

export class ChaptersController extends BaseController {
  async createChapter(courseId: string, chapterData: ChapterData, options: RequestOptions = {}) {
    const response = await this.request.post(`/api/courses/${courseId}/chapters`, {
      data: chapterData,
      failOnStatusCode: options.failOnStatusCode,
    });

    const json = await response.json();
    let id;

    if (options.failOnStatusCode) {
      id = json.id;
    }

    return { response, json, id };
  }
}
