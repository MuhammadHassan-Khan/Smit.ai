'use client';

import { useParams } from 'next/navigation';
import { useEvaluationReport } from '@/hooks/useAssignment';
import { EvaluationReportView } from '@/components/report/evaluation-report';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Loader2, FileSearch } from 'lucide-react';
import Link from 'next/link';

export default function ReportPage() {
  const params = useParams();
  const submissionId = params.id as string;
  const { data: report, isLoading, error } = useEvaluationReport(submissionId);

  if (isLoading) {
    return (
      <div className="container mx-auto flex max-w-4xl items-center justify-center px-4 py-32">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/[0.06]">
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
          </div>
          <p className="font-medium">Loading report...</p>
          <p className="mt-1 text-sm text-muted-foreground">Fetching evaluation results</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="container mx-auto flex max-w-4xl items-center justify-center px-4 py-32">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
            <FileSearch className="h-8 w-8 text-destructive" />
          </div>
          <p className="text-lg font-medium text-destructive">Report not found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            This submission may not exist or is still being processed.
          </p>
          <Button variant="outline" className="mt-6" asChild>
            <Link href="/dashboard/student">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
          <Link href="/dashboard/student">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Link>
        </Button>
      </div>
      <EvaluationReportView report={report} />
    </div>
  );
}
