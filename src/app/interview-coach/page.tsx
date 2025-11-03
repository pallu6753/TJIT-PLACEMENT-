'use client';

import {useState, useEffect} from 'react';
import {
  generateInterviewQuestions,
} from '@/ai/flows/interview-coach-flow';
import type {InterviewQuestions} from '@/ai/schemas/interview-coach';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {BrainCircuit, Loader2} from 'lucide-react';

export default function InterviewCoachPage() {
  const [topic, setTopic] = useState('JavaScript Promises');
  const [questions, setQuestions] = useState<InterviewQuestions | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (currentTopic: string) => {
    if (!currentTopic.trim()) return;

    setIsLoading(true);
    setError(null);
    setQuestions(null);

    try {
      const result = await generateInterviewQuestions(currentTopic);
      setQuestions(result);
    } catch (err) {
      console.error(err);
      setError('Failed to generate questions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    // Automatically generate questions when the component mounts with the default topic.
    handleGenerate(topic);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    handleGenerate(topic);
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <Card className="glassmorphism text-white border-red-400/50">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
            <BrainCircuit className="h-8 w-8 text-red-400" />
            TJIT PO's Coach
          </CardTitle>
          <CardDescription className="text-white/80">
            Enter a domain (e.g., "React Hooks", "JavaScript Promises", "Teamwork") to generate practice questions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter a domain..."
              className="flex-grow bg-background/50 border-red-400/50 focus-visible:ring-red-400"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading} className="bg-red-600 hover:bg-red-700">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Under process
                </>
              ) : (
                'Generate Questions'
              )}
            </Button>
          </form>

          {error && <p className="mt-4 text-center text-red-400">{error}</p>}

          {questions && (
            <div className="mt-8">
              <Accordion type="single" collapsible className="w-full">
                {questions.questions.map((item, index) => (
                  <AccordionItem
                    value={`item-${index}`}
                    key={index}
                    className="glassmorphism mb-4 rounded-lg border px-4 border-red-500/30"
                  >
                    <AccordionTrigger className="text-left hover:no-underline text-lg font-semibold">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-white/80 pt-2 space-y-2">
                      <p className="font-semibold">Follow-up questions:</p>
                      <ul className="list-disc pl-5">
                        {item.follow_ups.map((fu, i) => (
                          <li key={i}>{fu}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
