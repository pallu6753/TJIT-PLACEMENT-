'use client';

import {useState, useRef, useEffect} from 'react';
import {MessageSquare, Send, User, Bot, Loader2} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {ScrollArea} from '@/components/ui/scroll-area';
import {cn} from '@/lib/utils';
import {invokeChatbot} from '@/ai/flows/chatbot-flow';
import type {Message} from '@/ai/schemas/chatbot';

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = {role: 'user', parts: [{text: input}]};
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = [...messages, userMessage];
      const result = await invokeChatbot({
        history: chatHistory.slice(0, -1), // Send history without the current message
        newMessage: input,
      });

      const modelMessage: Message = {
        role: 'model',
        parts: [{text: result.response}],
      };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMessage: Message = {
        role: 'model',
        parts: [{text: 'Sorry, something went wrong. Please try again.'}],
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <div className="text-center mb-8">
        <div className="inline-block rounded-full p-4 bg-yellow-900/30 mb-4">
          <MessageSquare className="h-10 w-10 text-yellow-400" />
        </div>
        <h1 className="text-4xl font-bold">TJIT PO's Chatbot</h1>
        <p className="mt-2 text-lg text-white/80">
          Your AI assistant for all placement-related questions.
        </p>
      </div>

      <div className="glassmorphism text-white border-yellow-400/50 rounded-lg p-4 h-[60vh] flex flex-col">
        <ScrollArea className="flex-grow pr-4 -mr-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn('flex items-start gap-4', {
                  'justify-end': message.role === 'user',
                })}
              >
                {message.role === 'model' && (
                  <div className="rounded-full p-2 bg-yellow-900/50">
                    <Bot className="h-6 w-6 text-yellow-400" />
                  </div>
                )}
                <div
                  className={cn('rounded-lg px-4 py-2 max-w-[80%]', {
                    'bg-blue-800': message.role === 'user',
                    'bg-gray-700/60': message.role === 'model',
                  })}
                >
                  <p className="whitespace-pre-wrap">{message.parts[0].text}</p>
                </div>
                {message.role === 'user' && (
                  <div className="rounded-full p-2 bg-blue-900/80">
                    <User className="h-6 w-6 text-blue-300" />
                  </div>
                )}
              </div>
            ))}
             {isLoading && (
              <div className="flex items-start gap-4">
                 <div className="rounded-full p-2 bg-yellow-900/50">
                    <Bot className="h-6 w-6 text-yellow-400" />
                  </div>
                <div className="rounded-lg px-4 py-2 bg-gray-700/60 flex items-center">
                   <Loader2 className="h-5 w-5 text-yellow-400 animate-spin" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="mt-4 flex gap-2 pt-4 border-t border-yellow-400/30">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question..."
            className="flex-grow bg-background/50 border-yellow-400/50 focus-visible:ring-yellow-400"
            disabled={isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-yellow-600 hover:bg-yellow-700 text-black"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
