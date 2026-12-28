import type { ExerciseData } from "@interfaces/ExerciseInterface";
import { createUniqueId } from "./UniqueIdFactory";

type ExerciseContent = Omit<ExerciseData, "title" | "kind">;

export function createCodeExerciseData(content: ExerciseContent): ExerciseData {
  return {
    title: `E2E code ${createUniqueId()}`,
    kind: "CODE",
    ...content,
  };
}

export function createQuizData(content: ExerciseContent): ExerciseData {
  return {
    title: `E2E quiz ${createUniqueId()}`,
    kind: "QUIZ",
    ...content,
  };
}
