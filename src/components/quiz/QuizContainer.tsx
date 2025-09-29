"use client";

import { useState } from "react";
import type { Quiz, ScoreResult } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";
import QuizGenerator from "./QuizGenerator";
import QuizInProgress from "./QuizInProgress";
import QuizResults from "./QuizResults";
import { Button } from "../ui/button";

type QuizState = "generate" | "start" | "progress" | "finished";

export default function QuizContainer() {
  const [quizState, setQuizState] = useState<QuizState>("generate");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [scoreResult, setScoreResult] = useState<ScoreResult | null>(null);

  const handleQuizGenerated = (generatedQuiz: Quiz) => {
    setQuiz(generatedQuiz);
    setQuizState("start");
  };

  const handleQuizStart = () => {
    setUserAnswers({});
    setQuizState("progress");
  };

  const handleQuizSubmit = (finalAnswers: Record<number, string>, result: ScoreResult) => {
    setUserAnswers(finalAnswers);
    setScoreResult(result);
    setQuizState("finished");
  };

  const handleRestart = () => {
    setQuiz(null);
    setUserAnswers({});
    setScoreResult(null);
    setQuizState("generate");
  };

  const renderState = () => {
    switch (quizState) {
      case "generate":
        return <QuizGenerator onQuizGenerated={handleQuizGenerated} />;
      case "start":
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold font-headline mb-4">{quiz?.title}</h2>
            <p className="text-muted-foreground mb-6">
              You've generated a quiz with {quiz?.questions.length} questions. Press Start when you're ready.
            </p>
            <Button onClick={handleQuizStart} size="lg">
              Start Quiz
            </Button>
          </div>
        );
      case "progress":
        if (!quiz) return null;
        return (
          <QuizInProgress
            quiz={quiz}
            onSubmit={handleQuizSubmit}
          />
        );
      case "finished":
        if (!scoreResult) return null;
        return <QuizResults scoreResult={scoreResult} onRestart={handleRestart} />;
      default:
        return null;
    }
  };

  return (
    <Card className="w-full shadow-2xl">
      <CardHeader>
        <div className="flex items-center gap-4">
          <BrainCircuit className="h-10 w-10 text-primary" />
          <div>
            <CardTitle className="font-headline text-3xl md:text-4xl">
              QuizWhiz
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="min-h-[400px] flex flex-col justify-center">
        {renderState()}
      </CardContent>
    </Card>
  );
}
