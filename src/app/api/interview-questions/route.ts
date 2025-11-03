import { NextResponse } from 'next/server';
import { generateInterviewQuestions } from '@/ai/flows/interview-coach-flow';

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    const { topic } = body;

    if (!topic || typeof topic !== 'string') {
      return NextResponse.json(
        { error: 'Topic is required and must be a string' },
        { status: 400 }
      );
    }

    // Generate questions using the AI flow
    const questions = await generateInterviewQuestions(topic);

    // Return the generated questions
    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error in interview-questions API:', error);
    return NextResponse.json(
      { error: 'Failed to generate interview questions' },
      { status: 500 }
    );
  }
}