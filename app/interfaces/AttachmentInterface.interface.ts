export interface AttachmentFile {
  name: string;
  mimeType: string;
  content: Buffer;
}

export interface AttachmentIdResponse {
  id: string;
}
