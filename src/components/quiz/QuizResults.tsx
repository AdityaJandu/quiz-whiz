"use client";

import type { ScoreResult } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "../ui/separator";

interface QuizResultsProps {
  scoreResult: ScoreResult;
  onRestart: () => void;
}

export default function QuizResults({ scoreResult, onRestart }: QuizResultsProps) {
  const { score, total, results } = scoreResult;
  const percentage = Math.round((score / total) * 100);

  const getAccentColor = () => {
    if (percentage >= 80) return "text-green-500";
    if (percentage >= 50) return "text-yellow-500";
    return "text-red-500";
  };
  
  return (
    <div className="w-full text-center">
      <h2 className="text-3xl font-bold font-headline mb-2">Quiz Complete!</h2>
      <p className="text-muted-foreground text-lg">Here's how you did.</p>
      
      <div className="my-8">
        <p className="text-5xl font-bold font-headline" style={{color: 'hsl(var(--accent))'}}>{percentage}%</p>
        <p className="text-xl text-muted-foreground mt-2">You answered {score} out of {total} questions correctly.</p>
      </div>

      <Card className="text-left mt-8">
        <CardHeader>
          <CardTitle className="font-headline">Answer Review</CardTitle>
          <CardDescription>Check your answers below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {results.map((result, index) => (
            <div key={index}>
              <div className="flex items-start gap-4">
                {result.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 mt-1 shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 mt-1 shrink-0" />
                )}
                <div>
                  <p className="font-semibold">{result.questionText}</p>
                  <p className={cn("text-sm mt-2", result.isCorrect ? "text-green-600" : "text-red-600")}>
                    Your answer: {result.userAnswer}
                  </p>
                  {!result.isCorrect && (
                    <p className="text-sm mt-1 text-gray-500 dark:text-gray-400">
                      Correct answer: {result.correctAnswer}
                    </p>
                  )}
                </div>
              </div>
              {index < results.length - 1 && <Separator className="mt-6" />}
            </div>
          ))}
        </CardContent>
      </Card>
      
      <Button onClick={onRestart} size="lg" className="mt-8">
        Take Another Quiz
      </Button>
    </div>
  );
}
