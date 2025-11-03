import {z} from 'genkit';

export const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  parts: z.array(z.object({text: z.string()})),
});

export type Message = z.infer<typeof MessageSchema>;

export const ChatRequestSchema = z.object({
  history: z.array(MessageSchema),
  newMessage: z.string(),
});

export type ChatRequest = z.infer<typeof ChatRequestSchema>;

export const ChatResponseSchema = z.object({
  response: z.string().describe('The chatbot\'s response.'),
});

export type ChatResponse = z.infer<typeof ChatResponseSchema>;

// Legacy schema - kept for reference, but new implementation uses MessageSchema
export const ChatHistorySchema = z.object({
  role: z.enum(['user', 'model']),
  text: z.string(),
});
