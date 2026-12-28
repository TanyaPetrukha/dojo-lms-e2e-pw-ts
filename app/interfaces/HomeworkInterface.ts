export type HomeworkDecision = "ACCEPTED" | "REVISION";

export interface HomeworkReview {
  status: HomeworkDecision;
  feedback: string;
}
