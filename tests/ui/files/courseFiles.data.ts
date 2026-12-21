import type { AttachmentFile } from "@interfaces/AttachmentInterface.interface";
import { createUniqueId } from "@factories/UniqueIdFactory.factory";
import { createCourseData } from "@factories/CourseFactory.factory";
import { createChapterData } from "@factories/ChapterFactory.factory";

export const maxFileSizeBytes = 5 * 1024 * 1024;

export const fileMessages = {
  invalidSize: "Файл має бути від 1 байта до 5 MB",
  invalidExtension: "Дозволено PDF, TXT, MD, CSV, JSON, PNG, JPG, ZIP",
  // Request body over ~5 MB is cut before the file itself is validated
  requestTooLarge: "Завеликий запит",
};

export function createTextFile(
  name = `e2e-${createUniqueId()}.txt`,
  content = `E2E file content ${createUniqueId()}`,
): AttachmentFile {
  return { name, mimeType: "text/plain", content: Buffer.from(content) };
}

export function createFileOfSize(name: string, bytes: number): AttachmentFile {
  return {
    name,
    mimeType: "application/octet-stream",
    content: Buffer.alloc(bytes, "a"),
  };
}

// Factories, so every test gets a file with a unique name
export const allowedFileCases = [
  {
    testId: 1,
    suffix: "with .pdf extension",
    createFile: () => createFileOfSize(`e2e-${createUniqueId()}.pdf`, 128),
  },
  {
    testId: 2,
    suffix: "with .png extension",
    createFile: () => createFileOfSize(`e2e-${createUniqueId()}.png`, 128),
  },
  {
    testId: 3,
    suffix: "with .json extension",
    createFile: () => createTextFile(`e2e-${createUniqueId()}.json`, '{"source":"e2e"}'),
  },
  {
    testId: 4,
    suffix: "with upper case extension",
    createFile: () => createTextFile(`E2E-${createUniqueId()}.TXT`),
  },
  {
    testId: 5,
    suffix: "of exactly 5 MB",
    createFile: () => createFileOfSize(`e2e-${createUniqueId()}.txt`, maxFileSizeBytes),
  },
];

export const rejectedFileCases = [
  {
    testId: 1,
    suffix: "with .exe extension",
    message: fileMessages.invalidExtension,
    createFile: () => createFileOfSize(`e2e-${createUniqueId()}.exe`, 128),
  },
  {
    testId: 2,
    suffix: "with .js extension",
    message: fileMessages.invalidExtension,
    createFile: () => createTextFile(`e2e-${createUniqueId()}.js`, "console.log('e2e');"),
  },
  {
    testId: 3,
    suffix: "that is empty",
    message: fileMessages.invalidSize,
    createFile: () => createFileOfSize(`e2e-${createUniqueId()}.txt`, 0),
  },
  {
    testId: 4,
    suffix: "of 5 MB plus 1 byte",
    message: fileMessages.invalidSize,
    createFile: () => createFileOfSize(`e2e-${createUniqueId()}.txt`, maxFileSizeBytes + 1),
  },
  {
    testId: 5,
    suffix: "of 6 MB",
    message: fileMessages.requestTooLarge,
    createFile: () => createFileOfSize(`e2e-${createUniqueId()}.txt`, 6 * 1024 * 1024),
  },
];

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
