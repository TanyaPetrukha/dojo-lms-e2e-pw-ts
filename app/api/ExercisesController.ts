import { BaseController } from "./BaseController";
import type { ExerciseData } from "@interfaces/ExerciseInterface";
import type { RequestOptions } from "@interfaces/RequestInterface";

export class ExercisesController extends BaseController {
  async createExercise(
    courseId: string,
    chapterId: string,
    exerciseData: ExerciseData,
    options: RequestOptions = {},
  ) {
    const response = await this.request.post(`/api/courses/${courseId}/chapters/${chapterId}/exercises`, {
      data: exerciseData,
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
