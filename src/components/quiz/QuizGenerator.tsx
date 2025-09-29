"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { generateQuizAction } from "@/app/actions";
import type { Quiz } from "@/lib/types";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters long.").max(100, "Topic must be 100 characters or less."),
});

interface QuizGeneratorProps {
  onQuizGenerated: (quiz: Quiz) => void;
}

export default function QuizGenerator({ onQuizGenerated }: QuizGeneratorProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const result = await generateQuizAction(values.topic);
    setIsLoading(false);

    if (result.success) {
      onQuizGenerated(result.quiz);
    } else {
      toast({
        variant: "destructive",
        title: "Quiz Generation Failed",
        description: result.error,
      });
    }
  }

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold font-headline mb-2">Welcome to QuizWhiz!</h2>
      <p className="text-muted-foreground mb-6">Enter a topic to generate a new quiz with AI.</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full max-w-sm">
          <FormField
            control={form.control}
            name="topic"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Topic</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., The Roman Empire" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Quiz...
              </>
            ) : (
              "Generate Quiz"
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
