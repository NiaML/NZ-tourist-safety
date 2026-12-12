export type Question = {
  id: string;
  category: "road-sign" | "give-way" | "speed-limit" | "hazard";
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
};

export type AnswerMap = Record<string, number | undefined>;

export type PracticeResult = {
  questionId: string;
  userAnswer: number;
  correctAnswer: number;
  isCorrect: boolean;
};

export type TestResult = {
  totalQuestions: number;
  correctCount: number;
  score: number;
  passed: boolean;
  details: PracticeResult[];
};
