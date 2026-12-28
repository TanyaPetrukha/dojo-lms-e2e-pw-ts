import type { APIClient } from "@api/APIClient";
import { createChapterData } from "@dataGenerator/ChapterFactory";
import { createCourseData } from "@dataGenerator/CourseFactory";
import { createQuizData } from "@dataGenerator/ExerciseFactory";
import { defaultUsers } from "@dataGenerator/defaultUsers";

export const accessMessages = {
  adminRequired: "Потрібні права адміністратора",
  enrollRequired: "Спочатку запишіться на курс",
};

type TargetIds = { courseId: string; chapterId: string };

export const courseFilePath = "tests/ui/files/testFiles/sample.txt";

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
    sendRequest: async (apiClient: APIClient, { courseId }: TargetIds) => {
      const { response } = await apiClient.chapters.createChapter(courseId, createChapterData());
      return response;
    },
  },
  {
    testId: 5,
    suffix: "creates an exercise",
    sendRequest: async (apiClient: APIClient, { courseId, chapterId }: TargetIds) => {
      const quizData = createQuizData({
        prompt: "Скільки буде 2 + 2?",
        options: ["3", "4"],
        answer: 1,
      });
      const { response } = await apiClient.exercises.createExercise(courseId, chapterId, quizData);

      return response;
    },
  },
  {
    testId: 6,
    suffix: "uploads a course file",
    sendRequest: async (apiClient: APIClient, { courseId }: TargetIds) => {
      const { response } = await apiClient.attachments.uploadAttachment(courseId, courseFilePath);
      return response;
    },
  },
  {
    testId: 7,
    suffix: "creates a course",
    sendRequest: async (apiClient: APIClient) => {
      const courseData = createCourseData({ published: false });
      const { response } = await apiClient.courses.createCourse(courseData);
      return response;
    },
  },
  {
    testId: 8,
    suffix: "deletes a course",
    sendRequest: (apiClient: APIClient, { courseId }: TargetIds) => apiClient.courses.deleteCourse(courseId),
  },
];

export const newPublishedCourse = () => createCourseData({ published: true });
export const newPublishedChapter = () => createChapterData({ published: true });
