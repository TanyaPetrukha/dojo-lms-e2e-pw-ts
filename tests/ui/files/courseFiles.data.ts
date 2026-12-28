import path from "path";
import { createCourseData } from "@dataGenerator/CourseFactory";
import { createChapterData } from "@dataGenerator/ChapterFactory";

const testFilesFolder = "tests/ui/files/testFiles";

export const fileMessages = {
  invalidSize: "Файл має бути від 1 байта до 5 MB",
  invalidExtension: "Дозволено PDF, TXT, MD, CSV, JSON, PNG, JPG, ZIP",
  requestTooLarge: "Завеликий запит",
};

export const sampleFileName = "sample.txt";
export const sampleFilePath = path.join(testFilesFolder, sampleFileName);

export const allowedFileCases = [
  {
    testId: 1,
    suffix: "with .pdf extension",
    fileName: "sample.pdf",
    file: path.join(testFilesFolder, "sample.pdf"),
  },
  {
    testId: 2,
    suffix: "with .png extension",
    fileName: "sample.png",
    file: path.join(testFilesFolder, "sample.png"),
  },
  {
    testId: 3,
    suffix: "with .json extension",
    fileName: "sample.json",
    file: path.join(testFilesFolder, "sample.json"),
  },
  {
    testId: 4,
    suffix: "with upper case extension",
    fileName: "UPPERCASE.TXT",
    file: path.join(testFilesFolder, "UPPERCASE.TXT"),
  },
  {
    testId: 5,
    suffix: "of exactly 5 MB",
    fileName: "exactly-5mb.txt",
    file: path.join(testFilesFolder, "exactly-5mb.txt"),
  },
];

export const rejectedFileCases = [
  {
    testId: 1,
    suffix: "with .exe extension",
    message: fileMessages.invalidExtension,
    file: path.join(testFilesFolder, "sample.exe"),
  },
  {
    testId: 2,
    suffix: "with .js extension",
    message: fileMessages.invalidExtension,
    file: path.join(testFilesFolder, "sample.js"),
  },
  {
    testId: 3,
    suffix: "that is empty",
    message: fileMessages.invalidSize,
    file: path.join(testFilesFolder, "empty.txt"),
  },
  {
    testId: 4,
    suffix: "of 5 MB plus 1 byte",
    message: fileMessages.invalidSize,
    file: path.join(testFilesFolder, "over-5mb.txt"),
  },
  {
    testId: 5,
    suffix: "of 6 MB",
    message: fileMessages.requestTooLarge,
    file: path.join(testFilesFolder, "6mb.txt"),
  },
];

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
