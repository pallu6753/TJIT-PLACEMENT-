'use server';
/**
 * @fileoverview An AI flow that generates interview questions.
 */

export type InterviewQuestions = {
  questions: Array<{
    question: string;
    follow_ups: string[];
  }>;
};

export async function generateInterviewQuestions(
  topic: string
): Promise<InterviewQuestions> {
  if (!topic || topic.trim().length === 0) {
    throw new Error('Topic is required');
  }

  const systemPrompt = "You are an experienced technical interviewer. Generate interview questions in JSON format.";
  const userPrompt = `Generate 5 technical interview questions about ${topic}. For each question, provide 2 relevant follow-up questions that an interviewer might ask.`;

  try {
    // Use the gemini-2.5-flash model with the updated API key
    const apiKey = 'AIzaSyCn3eIhr5azp1cSVJul9M4Y_hH_n_zjTqY';
    const endpoint = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Using API key in query param; Authorization header left empty to avoid invalid bearer usage
      },
      body: JSON.stringify({
        contents: [{
          role: 'user',
          parts: [{
            text: `${systemPrompt}\n\n${userPrompt}\n\nReturn response in this JSON format:\n{\n  "questions": [\n    {\n      "question": "Main question here",\n      "follow_ups": ["Follow up 1", "Follow up 2"]\n    }\n  ]\n}`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
          topP: 0.8,
          topK: 40
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const generatedText: string | undefined = data.candidates?.[0]?.content?.parts?.[0]?.text;

    // Helper: extract JSON substring from model output which may include code fences or explanation text
    function extractJsonFromText(text?: string): string | null {
      if (!text) return null;
      // Remove common markdown fences
      text = text.trim();
      // If text contains ```json ... ``` or ``` ... ``` remove fences
      const fenceMatch = text.match(/```(?:json)?\s([\s\S]*?)\s```/i);
      if (fenceMatch && fenceMatch[1]) {
        return fenceMatch[1].trim();
      }
      // Otherwise try to find first { and last } and extract
      const firstBrace = text.indexOf('{');
      const lastBrace = text.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        return text.substring(firstBrace, lastBrace + 1).trim();
      }
      return null;
    }

    const cleaned = extractJsonFromText(generatedText);
    if (cleaned) {
      try {
        const result = JSON.parse(cleaned);
        if (result && result.questions && Array.isArray(result.questions)) {
          return result as InterviewQuestions;
        }
      } catch (parseError) {
        console.error('Failed to parse cleaned AI response:', parseError);
        console.error('Cleaned text was:', cleaned);
      }
    } else {
      console.error('No JSON found in AI response. Raw output:', generatedText);
    }

    // Fallback response if parsing fails
    return {
      questions: [
        {
          question: 'Sorry, I encountered an error generating questions. Please try again.',
          follow_ups: [],
        },
      ],
    };
  } catch (err) {
    console.error('AI generation error:', err);
    return {
      questions: [
        {
          question: 'Sorry, I encountered an error generating questions. Please try again.',
          follow_ups: [],
        },
      ],
    };
  }
}
