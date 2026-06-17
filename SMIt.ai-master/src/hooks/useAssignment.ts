'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import type { EvaluationReport } from '@/types';

export function useUploadAssignment() {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Upload failed');
      }
      return res.json();
    },
  });
}

export function useEvaluationReport(submissionId: string | null) {
  return useQuery({
    queryKey: ['report', submissionId],
    queryFn: async () => {
      if (!submissionId) return null;
      const res = await fetch(`/api/submissions/${submissionId}`);
      if (!res.ok) throw new Error('Failed to fetch report');
      const data = await res.json();
      return data.report as EvaluationReport;
    },
    enabled: !!submissionId,
  });
}

export function useSubmissions(email?: string) {
  return useQuery({
    queryKey: ['submissions', email],
    queryFn: async () => {
      const url = email ? `/api/submissions?email=${encodeURIComponent(email)}` : '/api/submissions';
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch submissions');
      const data = await res.json();
      return data.submissions;
    },
  });
}
