export interface Question {
  text: string;
  options: string[];
  correctOption: string;
}

export interface Quiz {
  title: string;
  questions: Question[];
}

export type UserAnswer = {
  questionIndex: number;
  answer: string;
};

export type ScoreResult = {
  score: number;
  total: number;
  results: {
    questionText: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }[];
};
