import fs from "fs";
import { BaseController } from "./BaseController";
import type { RequestOptions } from "@interfaces/RequestInterface";

export class AttachmentsController extends BaseController {
  async uploadAttachment(courseId: string, filePath: string, options: RequestOptions = {}) {
    const file = fs.createReadStream(filePath);

    const response = await this.request.post(`/api/courses/${courseId}/attachments`, {
      multipart: { file },
      failOnStatusCode: options.failOnStatusCode,
    });

    const json = await response.json();
    let id;

    if (options.failOnStatusCode) {
      id = json.id;
    }

    return { response, json, id };
  }

  async getAttachment(courseId: string, fileId: string) {
    const response = await this.request.get(`/api/courses/${courseId}/attachments/${fileId}`);
    return response;
  }
}
