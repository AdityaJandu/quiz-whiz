"use client";

import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

interface QuizTimerProps {
  durationInSeconds: number;
  onTimeUp: () => void;
}

export default function QuizTimer({ durationInSeconds, onTimeUp }: QuizTimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationInSeconds);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, onTimeUp]);
  
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const isLowTime = timeLeft <= 30;

  return (
    <div className={`flex items-center gap-2 font-mono font-semibold p-2 rounded-md ${isLowTime ? 'text-red-500' : 'text-muted-foreground'}`}>
      <Timer className="h-5 w-5" />
      <span>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}
