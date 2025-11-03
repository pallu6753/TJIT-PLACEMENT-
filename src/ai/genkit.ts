import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

if (!process.env.GOOGLE_AI_API_KEY) {
  // Fail fast in development if the key is missing
  throw new Error('GOOGLE_AI_API_KEY environment variable is not set');
}

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GOOGLE_AI_API_KEY,
      apiVersion: 'v1', // Explicitly set the API version
    }),
  ],
});
