export type ExerciseKind = "QUIZ" | "CODE";

export interface ExerciseTestCase {
  input: number[];
  expected: number;
}

export interface ExerciseData {
  title: string;
  kind: ExerciseKind;
  prompt: string;
  options?: string[];
  answer?: number;
  starter?: string;
  tests?: ExerciseTestCase[];
}

export interface ExerciseIdResponse {
  id: string;
}
