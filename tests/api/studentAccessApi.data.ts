import type { APIClient } from "@controllers/APIClient";
import type { AttachmentFile } from "@interfaces/AttachmentInterface.interface";
import { createChapterData } from "@factories/ChapterFactory.factory";
import { createCourseData } from "@factories/CourseFactory.factory";
import { createQuizData } from "@factories/ExerciseFactory.factory";
import { createUniqueId } from "@factories/UniqueIdFactory.factory";
import { defaultUsers } from "@fixtures/users.data";

export const accessMessages = {
  adminRequired: "Потрібні права адміністратора",
};

type TargetIds = { courseId: string; chapterId: string };

const createTextFile = (): AttachmentFile => ({
  name: `e2e-${createUniqueId()}.txt`,
  mimeType: "text/plain",
  content: Buffer.from(`E2E file content ${createUniqueId()}`),
});

export const studentMutationParamTests = [
  {
    testId: 1,
    suffix: "updates a course",
    sendRequest: (apiClient: APIClient, { courseId }: TargetIds) =>
      apiClient.courses.updateCourse(courseId, createCourseData()),
  },
  {
    testId: 2,
    suffix: "adds a student to a course",
    sendRequest: (apiClient: APIClient, { courseId }: TargetIds) =>
      apiClient.courses.addStudent(courseId, defaultUsers.student.email),
  },
  {
    testId: 3,
    suffix: "removes a student from a course",
    sendRequest: (apiClient: APIClient, { courseId }: TargetIds) =>
      apiClient.courses.removeStudent(courseId, defaultUsers.student.email),
  },
  {
    testId: 4,
    suffix: "creates a chapter",
    sendRequest: (apiClient: APIClient, { courseId }: TargetIds) =>
      apiClient.chapters.createChapter(courseId, createChapterData()),
  },
  {
    testId: 5,
    suffix: "creates an exercise",
    sendRequest: (apiClient: APIClient, { courseId, chapterId }: TargetIds) =>
      apiClient.exercises.createExercise(
        courseId,
        chapterId,
        createQuizData({
          prompt: "Скільки буде 2 + 2?",
          options: ["3", "4"],
          answer: 1,
        }),
      ),
  },
  {
    testId: 6,
    suffix: "uploads a course file",
    sendRequest: (apiClient: APIClient, { courseId }: TargetIds) =>
      apiClient.attachments.uploadAttachment(courseId, createTextFile()),
  },
];

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
