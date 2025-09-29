'use server';
/**
 * @fileOverview An AI agent that generates a quiz from a given topic.
 *
 * - generateQuizFromTopic - A function that generates a quiz from a given topic.
 * - GenerateQuizFromTopicInput - The input type for the generateQuizFromTopic function.
 * - GenerateQuizFromTopicOutput - The return type for the generateQuizFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizFromTopicInputSchema = z.object({
  topic: z.string().describe('The topic to generate the quiz from.'),
});
export type GenerateQuizFromTopicInput = z.infer<typeof GenerateQuizFromTopicInputSchema>;

const GenerateQuizFromTopicOutputSchema = z.object({
  quiz: z.string().describe('The generated quiz in JSON format.'),
});
export type GenerateQuizFromTopicOutput = z.infer<typeof GenerateQuizFromTopicOutputSchema>;

export async function generateQuizFromTopic(input: GenerateQuizFromTopicInput): Promise<GenerateQuizFromTopicOutput> {
  return generateQuizFromTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizFromTopicPrompt',
  input: {schema: GenerateQuizFromTopicInputSchema},
  output: {schema: GenerateQuizFromTopicOutputSchema},
  prompt: `You are a quiz generator. Generate a quiz about the following topic: {{{topic}}}. The quiz should be returned in JSON format.

Example of JSON format:
{
  "quiz": {
    "title": "My Quiz",
    "questions": [
      {
        "text": "Question 1",
        "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
        "correctOption": "Option 1"
      },
      {
        "text": "Question 2",
        "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
        "correctOption": "Option 2"
      }
    ]
  }
}`,
});

const generateQuizFromTopicFlow = ai.defineFlow(
  {
    name: 'generateQuizFromTopicFlow',
    inputSchema: GenerateQuizFromTopicInputSchema,
    outputSchema: GenerateQuizFromTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
