"use client";

import type { Question } from "@/lib/types";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer?: string;
  onAnswerChange: (answer: string) => void;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerChange,
}: QuestionCardProps) {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-2">
        Question {questionNumber} of {totalQuestions}
      </p>
      <h3 className="text-xl md:text-2xl font-semibold mb-6">{question.text}</h3>
      <RadioGroup
        value={selectedAnswer}
        onValueChange={onAnswerChange}
        className="space-y-4"
      >
        {question.options.map((option, index) => (
          <div key={index} className="flex items-center space-x-3 p-4 border rounded-md has-[:checked]:bg-secondary has-[:checked]:border-primary transition-colors">
            <RadioGroupItem value={option} id={`option-${index}`} />
            <Label htmlFor={`option-${index}`} className="text-base font-normal flex-1 cursor-pointer">
              {option}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
