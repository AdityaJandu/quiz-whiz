"use server";

import { generateQuizFromTopic } from "@/ai/flows/generate-quiz-from-topic";
import type { Question, Quiz, ScoreResult, UserAnswer } from "@/lib/types";

export async function generateQuizAction(
  topic: string
): Promise<{ success: true; quiz: Quiz } | { success: false; error: string }> {
  if (!topic) {
    return { success: false, error: "Topic cannot be empty." };
  }

  try {
    const result = await generateQuizFromTopic({ topic });
    const parsed = JSON.parse(result.quiz);
    // The AI sometimes wraps the quiz in a "quiz" object
    const quizData = parsed.quiz ? parsed.quiz : parsed;

    if (!quizData.title || !quizData.questions || !Array.isArray(quizData.questions)) {
      throw new Error("Invalid quiz format from AI.");
    }
    
    return { success: true, quiz: quizData as Quiz };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return {
      success: false,
      error: `Failed to generate quiz. The AI might have returned an unexpected format. Please try again. Error: ${errorMessage}`,
    };
  }
}

export async function scoreQuizAction(
  questions: Question[],
  userAnswers: Record<number, string>
): Promise<ScoreResult> {
  let score = 0;
  const results = questions.map((question, index) => {
    const userAnswer = userAnswers[index] || "Not answered";
    const isCorrect = userAnswer === question.correctOption;
    if (isCorrect) {
      score++;
    }
    return {
      questionText: question.text,
      userAnswer,
      correctAnswer: question.correctOption,
      isCorrect,
    };
  });

  return {
    score,
    total: questions.length,
    results,
  };
}
