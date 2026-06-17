'use client';

import { useAnalytics } from '@/hooks/useDashboard';
import { useSubmissions } from '@/hooks/useAssignment';
import { AnalyticsCards, CommonMistakes, ScoreDistribution } from './analytics-cards';
import { SubmissionTable } from './submission-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { EvaluationReport } from '@/types';

export function InstructorDashboardContent() {
  const { data: analytics, isLoading: analyticsLoading } = useAnalytics();
  const { data: submissions } = useSubmissions();

  const reportsMap = new Map<string, EvaluationReport>();

  return (
    <div className="space-y-8">
      <AnalyticsCards analytics={analytics} isLoading={analyticsLoading} />

      <Tabs defaultValue="submissions" className="space-y-6">
        <TabsList variant="line" className="w-full justify-start gap-0 border-b border-border/50 pb-px">
          <TabsTrigger value="submissions">All Submissions</TabsTrigger>
          <TabsTrigger value="mistakes">Common Mistakes</TabsTrigger>
          <TabsTrigger value="grades">Grade Distribution</TabsTrigger>
          <TabsTrigger value="students">Student Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="submissions">
          <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
            <CardHeader>
              <CardTitle className="text-xl font-semibold tracking-tight">Recent Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              <SubmissionTable
                submissions={submissions || []}
                reports={reportsMap}
                isLoading={analyticsLoading}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mistakes">
          <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
            <CardHeader>
              <CardTitle className="text-xl font-semibold tracking-tight">Most Common Mistakes</CardTitle>
            </CardHeader>
            <CardContent>
              <CommonMistakes analytics={analytics} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grades">
          <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
            <CardHeader>
              <CardTitle className="text-xl font-semibold tracking-tight">Score Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ScoreDistribution analytics={analytics} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="students">
          <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
            <CardHeader>
              <CardTitle className="text-xl font-semibold tracking-tight">Student Performance</CardTitle>
            </CardHeader>
            <CardContent>
              {analytics?.studentPerformances && analytics.studentPerformances.length > 0 ? (
                <div className="-mx-6 divide-y divide-border/50">
                  {analytics.studentPerformances.map((sp, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-6 py-4 transition-all duration-200 hover:bg-gradient-to-r hover:from-muted/20 hover:to-transparent"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{sp.studentName}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {sp.submissionCount} submissions
                        </p>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <p className="text-sm font-semibold">
                          Avg: {sp.averageScore}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Grade: {sp.latestGrade}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-12 text-center text-sm text-muted-foreground">No student data yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
