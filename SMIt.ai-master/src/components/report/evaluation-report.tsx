'use client';

import type { EvaluationReport as EvaluationReportType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScoreGauge } from './score-gauge';
import { CodeReviewDisplay } from './code-review';
import { RubricTable } from './rubric-table';
import { TutorExplanationDisplay } from './tutor-explanation';
import { FeedbackCard } from './feedback-card';
import { CheckCircle2, XCircle, FileCode, Lightbulb, Sparkles, GraduationCap } from 'lucide-react';

interface EvaluationReportViewProps {
  report: EvaluationReportType;
}

function getConceptBadge(status: string) {
  switch (status) {
    case 'excellent': return { variant: 'default' as const, className: 'bg-success/10 text-success hover:bg-success/20 border-0' };
    case 'good': return { variant: 'secondary' as const, className: 'bg-info/10 text-info hover:bg-info/20 border-0' };
    case 'needs-improvement': return { variant: 'outline' as const, className: 'text-warning border-warning/30' };
    default: return { variant: 'destructive' as const, className: '' };
  }
}

export function EvaluationReportView({ report }: EvaluationReportViewProps) {
  return (
    <div className="space-y-10">
      <div className="text-center animate-fade-in-up">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/[0.04] ring-1 ring-primary/10 shadow-lg shadow-primary/5">
          <GraduationCap className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Assignment Report</h1>
        <p className="mt-2 text-muted-foreground">
          {report.studentName} &middot; {report.assignmentName}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileCode className="h-5 w-5 text-primary" /> Structure Check
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {report.structureCheck.passed ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <span className="font-semibold text-success">Passed</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-destructive" />
                  <span className="font-semibold text-destructive">Failed</span>
                </>
              )}
            </div>
            <ul className="mt-3 space-y-1.5">
              {report.structureCheck.details.map((d, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/40" />
                  {d}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5 text-primary" /> Roman Urdu Explanation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TutorExplanationDisplay explanation={report.tutorExplanation} />
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Lightbulb className="h-5 w-5 text-primary" /> Code Review
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CodeReviewDisplay review={report.codeReview} />
        </CardContent>
      </Card>

      <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
        <CardHeader>
          <CardTitle className="text-lg font-semibold tracking-tight">Concept Understanding</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {Object.entries(report.conceptUnderstanding).map(([key, val]) => {
              const badge = getConceptBadge(val.status);
              return (
                <div key={key} className="rounded-xl bg-gradient-to-br from-muted/30 to-muted/10 p-4 text-center ring-1 ring-border/50 transition-all duration-200 hover:shadow-md hover:shadow-primary/[0.02] hover:-translate-y-0.5">
                  <div className="mb-1.5 text-2xl font-bold tracking-tight">{val.score}/{val.maxScore}</div>
                  <Badge variant={badge.variant} className={`text-[10px] ${badge.className}`}>
                    {val.status === 'needs-improvement' ? 'Needs Work' : val.status}
                  </Badge>
                  <p className="mt-2 text-xs capitalize text-muted-foreground">{key.replace(/-/g, ' ')}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50 h-full">
            <CardHeader>
              <CardTitle className="text-lg font-semibold tracking-tight">Rubric Evaluation</CardTitle>
            </CardHeader>
            <CardContent>
              <RubricTable rubric={report.rubric} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50 h-full">
            <CardHeader>
              <CardTitle className="text-lg font-semibold tracking-tight">Final Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-8">
              <ScoreGauge score={report.rubric.total} label="Total Score" size="lg" />
              <p className="mt-4 text-2xl font-bold tracking-tight">Grade: {report.rubric.grade}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileCode className="h-5 w-5 text-primary" /> Corrected Code
          </CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="max-h-96 overflow-auto rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 p-5 text-xs leading-relaxed ring-1 ring-border/50 shadow-inner">
            <code>{report.correctedCode}</code>
          </pre>
        </CardContent>
      </Card>

      <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
        <CardHeader>
          <CardTitle className="text-lg font-semibold tracking-tight">Personalized Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <FeedbackCard feedback={report.feedback} />
        </CardContent>
      </Card>
    </div>
  );
}
