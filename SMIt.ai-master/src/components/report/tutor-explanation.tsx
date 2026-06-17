'use client';

import type { TutorExplanation } from '@/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, MessageCircle } from 'lucide-react';

interface TutorExplanationProps {
  explanation: TutorExplanation;
}

export function TutorExplanationDisplay({ explanation }: TutorExplanationProps) {
  if (!explanation.mistakes.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 ring-1 ring-border/50">
          <Sparkles className="h-5 w-5 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">No mistakes to explain.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {explanation.mistakes.map((mistake, i) => (
        <div key={i} className="rounded-xl bg-gradient-to-br from-muted/30 to-muted/10 p-5 ring-1 ring-border/50 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <MessageCircle className="h-3.5 w-3.5 text-primary" />
            </div>
            <h4 className="text-sm font-semibold">
              Mistake {i + 1}: {mistake.mistake}
            </h4>
          </div>
          <Tabs defaultValue="english">
            <TabsList className="mb-3">
              <TabsTrigger value="english">English</TabsTrigger>
              <TabsTrigger value="roman-urdu">Roman Urdu</TabsTrigger>
            </TabsList>
            <TabsContent value="english" className="text-sm leading-relaxed">
              <p>{mistake.explanation}</p>
              {mistake.correctedExample && (
                <pre className="mt-3 rounded-lg bg-muted/50 p-4 text-xs leading-relaxed ring-1 ring-border">
                  {mistake.correctedExample}
                </pre>
              )}
            </TabsContent>
            <TabsContent value="roman-urdu" className="text-sm leading-relaxed">
              <p>{mistake.romanUrdu}</p>
              {mistake.correctedExample && (
                <pre className="mt-3 rounded-lg bg-muted/50 p-4 text-xs leading-relaxed ring-1 ring-border">
                  {mistake.correctedExample}
                </pre>
              )}
            </TabsContent>
          </Tabs>
        </div>
      ))}
    </div>
  );
}
