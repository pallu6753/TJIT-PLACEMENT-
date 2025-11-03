import { NextResponse } from 'next/server';

const apiKey = process.env.GOOGLE_AI_API_KEY;
const modelEndpoint = (model: string) => `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message } = body;
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Try calling Gemini
    try {
      const resp = await fetch(modelEndpoint('gemini-2.5-flash'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            role: 'user',
            parts: [{ text: `You are a helpful assistant. Reply concisely to: ${message}` }]
          }],
          generationConfig: { maxOutputTokens: 512 }
        })
      });

      if (resp.ok) {
        const data = await resp.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return NextResponse.json({ reply: text });
      }
    } catch (e) {
      console.error('Gemini chatbot call failed:', e);
    }

    // Fallback: simple echo with small transformation
    const fallback = `I received your message: "${message}". Try asking me for interview questions by topic.`;
    return NextResponse.json({ reply: fallback });
  } catch (err) {
    console.error('Chatbot API error:', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
