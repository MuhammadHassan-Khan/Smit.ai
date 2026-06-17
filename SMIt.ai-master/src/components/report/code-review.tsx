'use client';

import type { CodeReviewResult } from '@/types';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle, Bug, Lightbulb } from 'lucide-react';

interface CodeReviewProps {
  review: CodeReviewResult;
}

export function CodeReviewDisplay({ review }: CodeReviewProps) {
  if (!review.issues.length && !review.warnings.length && !review.suggestions.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-success/10 to-success/5 ring-1 ring-success/20">
          <Bug className="h-6 w-6 text-success" />
        </div>
        <p className="text-sm font-medium text-muted-foreground">No issues found. Great code!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {review.issues.length > 0 && (
        <div className="space-y-3">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-destructive">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-destructive/10">
              <Bug className="h-3.5 w-3.5" />
            </div>
            Issues ({review.issues.length})
          </h4>
          <ScrollArea className="max-h-72">
            <div className="space-y-2">
              {review.issues.map((issue, i) => (
                <div key={i} className="rounded-xl border border-destructive/10 bg-gradient-to-r from-destructive/[0.02] to-transparent p-4 text-sm transition-all duration-200 hover:from-destructive/[0.04] hover:shadow-sm ring-1 ring-destructive/5">
                  <div className="mb-2 flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant={
                        issue.severity === 'error'
                          ? 'destructive'
                          : issue.severity === 'warning'
                            ? 'secondary'
                            : 'outline'
                      }
                      className="text-[10px]"
                    >
                      {issue.severity}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      {issue.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {issue.file}:{issue.line}
                    </span>
                  </div>
                  <p className="mb-1 leading-relaxed">{issue.message}</p>
                  {issue.recommendation && (
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">Fix:</span> {issue.recommendation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {review.warnings.length > 0 && (
        <div className="space-y-3">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-warning">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-warning/10">
              <AlertTriangle className="h-3.5 w-3.5" />
            </div>
            Warnings ({review.warnings.length})
          </h4>
          <div className="space-y-2">
            {review.warnings.map((w, i) => (
              <div key={i} className="rounded-xl border border-warning/10 bg-gradient-to-r from-warning/[0.02] to-transparent p-4 text-sm transition-all duration-200 hover:from-warning/[0.04] hover:shadow-sm ring-1 ring-warning/5">
                <span className="text-xs text-muted-foreground">
                  {w.file}:{w.line}
                </span>
                <p className="mt-1 leading-relaxed">{w.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {review.suggestions.length > 0 && (
        <div className="space-y-3">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-info">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-info/10">
              <Lightbulb className="h-3.5 w-3.5" />
            </div>
            Suggestions ({review.suggestions.length})
          </h4>
          <div className="space-y-2">
            {review.suggestions.map((s, i) => (
              <div key={i} className="rounded-xl border border-info/10 bg-gradient-to-r from-info/[0.02] to-transparent p-4 text-sm transition-all duration-200 hover:from-info/[0.04] hover:shadow-sm ring-1 ring-info/5">
                <span className="text-xs text-muted-foreground">
                  {s.file}:{s.line}
                </span>
                <p className="mt-1 leading-relaxed">{s.message}</p>
                {s.example && (
                  <pre className="mt-2 rounded-lg bg-muted/50 p-3 text-xs leading-relaxed ring-1 ring-border">{s.example}</pre>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
