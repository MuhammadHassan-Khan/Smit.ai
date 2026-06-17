'use client';

import type { AssignmentSubmission, EvaluationReport } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, ExternalLink, CheckCircle2, Clock, XCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface SubmissionTableProps {
  submissions: AssignmentSubmission[];
  reports: Map<string, EvaluationReport>;
  isLoading: boolean;
  showStudent?: boolean;
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'completed':
      return { variant: 'default' as const, icon: CheckCircle2, className: 'bg-success/10 text-success hover:bg-success/20 border-0' };
    case 'evaluating':
      return { variant: 'secondary' as const, icon: Loader2, className: 'bg-info/10 text-info hover:bg-info/20 border-0' };
    case 'error':
      return { variant: 'destructive' as const, icon: XCircle, className: 'border-0' };
    default:
      return { variant: 'outline' as const, icon: Clock, className: '' };
  }
}

export function SubmissionTable({
  submissions,
  reports,
  isLoading,
  showStudent,
}: SubmissionTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 animate-pulse rounded-xl bg-gradient-to-r from-muted/50 to-muted/30" />
        ))}
      </div>
    );
  }

  if (!submissions.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 ring-1 ring-border/50">
          <FileText className="h-6 w-6 text-muted-foreground" />
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">No submissions yet.</p>
          <p className="text-xs text-muted-foreground mt-1">Upload your first assignment to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="max-h-96">
      <div className="-mx-6 space-y-1">
        {submissions.map((sub) => {
          const report = reports.get(sub.id);
          const statusBadge = getStatusBadge(sub.status);
          return (
            <div
              key={sub.id}
              className="group flex items-center justify-between px-6 py-4 transition-all duration-200 hover:bg-gradient-to-r hover:from-muted/20 hover:to-transparent rounded-none"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {sub.assignmentName}
                </p>
                {!showStudent && (
                  <p className="truncate text-xs text-muted-foreground mt-0.5">
                    {sub.studentName} &middot; {sub.studentEmail}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <Badge variant={statusBadge.variant} className={`text-[10px] ${statusBadge.className}`}>
                    <statusBadge.icon className="mr-1 h-3 w-3" />
                    {sub.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(sub.submittedAt).toLocaleDateString()}
                  </span>
                  {report && (
                    <span className="text-xs font-semibold text-primary">
                      Score: {report.rubric.total}/100 ({report.rubric.grade})
                    </span>
                  )}
                </div>
              </div>
              <Button variant="ghost" size="icon" className="ml-2 shrink-0 text-muted-foreground opacity-0 transition-all duration-200 group-hover:opacity-100 hover:text-primary" asChild>
                <Link href={`/report/${sub.id}`}>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
