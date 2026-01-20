export type QuestionType = "single" | "multiple" | "text";

export type Question = {
  id: number;
  testId?: number;
  type: QuestionType;
  text: string;
  options?: string[];
  required?: boolean;
  shuffle?: boolean;
  score?: number;
};

export type Answers = {
  [questionId: number]: string | string[];
};
