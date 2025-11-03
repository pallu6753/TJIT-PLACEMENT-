'use client';

import { useState } from 'react';
import { questions, QuestionCategory } from '@/lib/questions';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { Brain, Code, User, Puzzle, BookOpen } from 'lucide-react';

const categories: (QuestionCategory | 'All')[] = ['All', 'Technical', 'Aptitude', 'HR', 'Puzzle'];

const categoryStyles = {
    Technical: {
        icon: Code,
        color: "text-blue-400",
        borderColor: "border-blue-500/50"
    },
    Aptitude: {
        icon: Brain,
        color: "text-green-400",
        borderColor: "border-green-500/50"
    },
    HR: {
        icon: User,
        color: "text-purple-400",
        borderColor: "border-purple-500/50"
    },
    Puzzle: {
        icon: Puzzle,
        color: "text-orange-400",
        borderColor: "border-orange-500/50"
    },
     All: {
        icon: BookOpen,
        color: "text-yellow-400",
    }
}

export default function QuestionBankPage() {
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | 'All'>('All');

  const filteredQuestions =
    selectedCategory === 'All'
      ? questions
      : questions.filter((q) => q.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Question Bank</h1>
        <p className="mt-2 text-lg text-white/80">
          Practice with a vast collection of categorized interview questions.
        </p>
      </div>

      {/* Category Filters */}
      <div className="mt-12 mb-8 flex flex-wrap justify-center gap-4">
        {categories.map((category) => {
            const style = categoryStyles[category];
            return (
                 <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                        "transition-all duration-200",
                        selectedCategory === category 
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-background/50 text-white hover:bg-secondary hover:text-white',
                    )}
                >
                    <style.icon className={cn("mr-2 h-5 w-5", style.color)} />
                    {category}
                </Button>
            )
        })}
      </div>

      {/* Questions Accordion */}
      <div className="w-full max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {filteredQuestions.map((item) => {
             const style = categoryStyles[item.category];
             return (
                <AccordionItem 
                    value={`item-${item.id}`} 
                    key={item.id}
                    className={`glassmorphism mb-4 rounded-lg border px-4 ${style.borderColor}`}
                >
                    <AccordionTrigger className="text-left hover:no-underline text-lg font-semibold">
                         <div className='flex items-center'>
                            <style.icon className={`mr-3 h-5 w-5 flex-shrink-0 ${style.color}`} />
                            {item.question}
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-white/80 pt-2">
                        {item.answer}
                    </AccordionContent>
                </AccordionItem>
             )
          })}
        </Accordion>
      </div>
    </div>
  );
}
