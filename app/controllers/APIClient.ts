import { APIRequestContext } from "@playwright/test";
import { AttachmentsController } from "./AttachmentsController.controller";
import { AuthController } from "./AuthController.controller";
import { ChaptersController } from "./ChaptersController.controller";
import { CoursesController } from "./CoursesController.controller";
import { ExercisesController } from "./ExercisesController.controller";

export class APIClient {
  readonly attachments: AttachmentsController;
  readonly auth: AuthController;
  readonly chapters: ChaptersController;
  readonly courses: CoursesController;
  readonly exercises: ExercisesController;

  constructor(request: APIRequestContext) {
    this.attachments = new AttachmentsController(request);
    this.auth = new AuthController(request);
    this.chapters = new ChaptersController(request);
    this.courses = new CoursesController(request);
    this.exercises = new ExercisesController(request);
  }
}
