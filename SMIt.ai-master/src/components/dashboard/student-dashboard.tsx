'use client';

import { useState } from 'react';
import { FileUpload } from '@/components/upload/file-upload';
import { useUploadAssignment, useSubmissions } from '@/hooks/useAssignment';
import { SubmissionTable } from './submission-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EvaluationReportView } from '@/components/report/evaluation-report';
import type { EvaluationReport } from '@/types';
import { toast } from 'sonner';

export function StudentDashboardContent() {
  const [activeTab, setActiveTab] = useState('upload');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [latestReport, setLatestReport] = useState<EvaluationReport | null>(null);

  const uploadMutation = useUploadAssignment();
  const { data: submissions } = useSubmissions();

  const handleUpload = async (formData: FormData) => {
    setUploadProgress(30);
    try {
      const result = await uploadMutation.mutateAsync(formData);
      setUploadProgress(100);
      setLatestReport(result.report);
      setActiveTab('report');
      toast.success('Assignment evaluated successfully!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadProgress(0);
    }
  };

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
      <TabsList variant="line" className="w-full justify-start gap-0 border-b border-border/50 pb-px">
        <TabsTrigger value="upload">Upload Assignment</TabsTrigger>
        <TabsTrigger value="history">Submission History</TabsTrigger>
        {latestReport && <TabsTrigger value="report">Latest Report</TabsTrigger>}
      </TabsList>

      <TabsContent value="upload">
        <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
          <CardHeader>
            <CardTitle className="text-xl font-semibold tracking-tight">Submit Your Assignment</CardTitle>
          </CardHeader>
          <CardContent>
            <FileUpload
              onUpload={handleUpload}
              isUploading={uploadMutation.isPending}
              progress={uploadProgress}
            />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="history">
        <Card className="border-0 bg-card shadow-lg shadow-primary/[0.02] ring-1 ring-border/50">
          <CardHeader>
            <CardTitle className="text-xl font-semibold tracking-tight">Your Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <SubmissionTable
              submissions={submissions || []}
              reports={new Map()}
              isLoading={false}
            />
          </CardContent>
        </Card>
      </TabsContent>

      {latestReport && (
        <TabsContent value="report">
          <EvaluationReportView report={latestReport} />
        </TabsContent>
      )}
    </Tabs>
  );
}
