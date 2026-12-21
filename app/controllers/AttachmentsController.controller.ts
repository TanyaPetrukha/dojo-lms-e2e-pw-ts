import { BaseController } from "./BaseController.controller";
import type { AttachmentFile, AttachmentIdResponse } from "@interfaces/AttachmentInterface.interface";

export class AttachmentsController extends BaseController {
  async uploadAttachment(courseId: string, file: AttachmentFile) {
    const response = await this.request.post(`/api/courses/${courseId}/attachments`, {
      multipart: {
        file: {
          name: file.name,
          mimeType: file.mimeType,
          buffer: file.content,
        },
      },
    });
    return response;
  }

  async uploadAttachmentId(courseId: string, file: AttachmentFile) {
    const response = await this.uploadAttachment(courseId, file);
    if (response.status() !== 201) {
      throw new Error(`Upload attachment failed: ${response.status()} ${await response.text()}`);
    }
    const { id } = (await response.json()) as AttachmentIdResponse;
    return id;
  }

  async getAttachment(courseId: string, fileId: string) {
    const response = await this.request.get(`/api/courses/${courseId}/attachments/${fileId}`);
    return response;
  }
}
