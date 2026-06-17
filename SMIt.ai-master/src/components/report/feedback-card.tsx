'use client';

import type { FeedbackResult } from '@/types';
import { CheckCircle2, AlertCircle, ArrowRight, MessageSquare } from 'lucide-react';
import type React from 'react';

interface FeedbackCardProps {
  feedback: FeedbackResult;
}

function StrengthsSection({ icon: Icon, title, items }: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: string[];
}) {
  if (!items.length) return null;
  return (
    <div className="rounded-xl border border-success/10 bg-gradient-to-br from-success/[0.02] to-transparent p-5 ring-1 ring-success/5">
      <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-success">
        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-success/10">
          <Icon className="h-3.5 w-3.5" />
        </div>
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function WarningsSection({ icon: Icon, title, items }: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: string[];
}) {
  if (!items.length) return null;
  return (
    <div className="rounded-xl border border-warning/10 bg-gradient-to-br from-warning/[0.02] to-transparent p-5 ring-1 ring-warning/5">
      <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-warning">
        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-warning/10">
          <Icon className="h-3.5 w-3.5" />
        </div>
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SuggestionsSection({ icon: Icon, title, items }: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: string[];
}) {
  if (!items.length) return null;
  return (
    <div className="rounded-xl border border-info/10 bg-gradient-to-br from-info/[0.02] to-transparent p-5 ring-1 ring-info/5">
      <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-info">
        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-info/10">
          <Icon className="h-3.5 w-3.5" />
        </div>
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-info" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FeedbackCard({ feedback }: FeedbackCardProps) {
  return (
    <div className="space-y-4">
      {feedback.strengths.length > 0 && (
        <StrengthsSection
          icon={CheckCircle2}
          title="Strengths"
          items={feedback.strengths}
        />
      )}

      {feedback.weaknesses.length > 0 && (
        <WarningsSection
          icon={AlertCircle}
          title="Areas to Improve"
          items={feedback.weaknesses}
        />
      )}

      {feedback.recommendations.length > 0 && (
        <SuggestionsSection
          icon={ArrowRight}
          title="Recommended Practice"
          items={feedback.recommendations}
        />
      )}

      {feedback.teacherComment && (
        <div className="rounded-xl border border-primary/10 bg-gradient-to-br from-primary/[0.02] to-transparent p-5 ring-1 ring-primary/5">
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10">
              <MessageSquare className="h-3.5 w-3.5" />
            </div>
            Teacher&apos;s Comment
          </h4>
          <p className="text-sm leading-relaxed italic text-muted-foreground">
            &ldquo;{feedback.teacherComment}&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
