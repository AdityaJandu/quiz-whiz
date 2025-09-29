"use client";

import { useState } from "react";
import type { Quiz, ScoreResult } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import QuestionCard from "./QuestionCard";
import QuizTimer from "./QuizTimer";
import { scoreQuizAction } from "@/app/actions";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { Loader2 } from "lucide-react";

interface QuizInProgressProps {
  quiz: Quiz;
  onSubmit: (finalAnswers: Record<number, string>, result: ScoreResult) => void;
}

export default function QuizInProgress({ quiz, onSubmit }: QuizInProgressProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalQuestions = quiz.questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswerChange = (answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [currentQuestionIndex]: answer }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const result = await scoreQuizAction(quiz.questions, userAnswers);
    onSubmit(userAnswers, result);
    setIsSubmitting(false);
  };
  
  const handleTimeUp = () => {
    handleSubmit();
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-headline text-2xl">{quiz.title}</h2>
        <QuizTimer durationInSeconds={totalQuestions * 30} onTimeUp={handleTimeUp} />
      </div>
      <Progress value={progress} className="mb-6" />
      
      <QuestionCard
        question={quiz.questions[currentQuestionIndex]}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
        selectedAnswer={userAnswers[currentQuestionIndex]}
        onAnswerChange={handleAnswerChange}
      />
      
      <div className="mt-8 flex justify-between items-center">
        <Button onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
          Previous
        </Button>
        
        {currentQuestionIndex < totalQuestions - 1 ? (
          <Button onClick={handleNext}>
            Next
          </Button>
        ) : (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90">Submit</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure you want to submit?</AlertDialogTitle>
                <AlertDialogDescription>
                  Make sure you've answered all questions to the best of your ability. You won't be able to change your answers after submitting.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction onClick={handleSubmit} disabled={isSubmitting}>
                   {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Yes, Submit Quiz"
                  )}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
    </div>
  );
}
