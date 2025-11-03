'use server';
/**
 * @fileoverview A server-side flow for handling chatbot conversations.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {
  ChatHistorySchema,
  ChatRequest,
  ChatResponse,
  ChatResponseSchema,
} from '@/ai/schemas/chatbot';
import {z} from 'zod';

export async function invokeChatbot(
  request: ChatRequest
): Promise<ChatResponse> {
  const {history, newMessage} = request;

  const systemPrompt = `You are TJIT PO's Chatbot, an expert AI assistant for the T. John Institute of Technology Placement Office. Your role is to provide helpful, accurate, and concise information to students regarding placement activities, career guidance, company information, and interview preparation. Be friendly and professional.`;

  const messages = [
    ...history,
    {role: 'user' as const, parts: [{text: newMessage}]},
  ];
  // Build request body for Google Generative Language API
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_AI_API_KEY environment variable is not set');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const contents = [
    { role: 'system', parts: [{ text: systemPrompt }] },
    // map history
    ...messages,
  ];

  try {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512,
          topP: 0.95,
        },
      }),
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error('Generative API error:', resp.status, text);
      return { response: 'Sorry, I had trouble generating a response.' };
    }

    const data = await resp.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (generatedText && typeof generatedText === 'string') {
      return { response: generatedText } as ChatResponse;
    }

    return { response: 'Sorry, I had trouble generating a response.' };
  } catch (err) {
    console.error('invokeChatbot error:', err);
    return { response: 'Sorry, I had trouble generating a response.' };
  }
}
