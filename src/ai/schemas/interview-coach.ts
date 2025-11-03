import {z} from 'genkit';

export const InterviewQuestionsSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The interview question.'),
      follow_ups: z
        .array(z.string())
        .describe('A list of follow-up questions.'),
    })
  ),
});
export type InterviewQuestions = z.infer<typeof InterviewQuestionsSchema>;
