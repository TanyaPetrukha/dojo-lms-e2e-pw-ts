import { BaseController } from "./BaseController.controller";
import type { ExerciseData, ExerciseIdResponse } from "@interfaces/ExerciseInterface.interface";

export class ExercisesController extends BaseController {
  async createExercise(courseId: string, chapterId: string, exerciseData: ExerciseData) {
    const response = await this.request.post(`/api/courses/${courseId}/chapters/${chapterId}/exercises`, {
      data: exerciseData,
    });
    return response;
  }

  async createExerciseId(courseId: string, chapterId: string, exerciseData: ExerciseData) {
    const response = await this.createExercise(courseId, chapterId, exerciseData);
    if (response.status() !== 201) {
      throw new Error(`Create exercise failed: ${response.status()} ${await response.text()}`);
    }
    const { id } = (await response.json()) as ExerciseIdResponse;
    return id;
  }
}
