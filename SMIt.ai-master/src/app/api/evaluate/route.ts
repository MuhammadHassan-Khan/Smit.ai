import { NextRequest, NextResponse } from 'next/server';
import { evaluateSubmission, getSubmissions } from '@/features/evaluation/evaluation-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return NextResponse.json({ error: 'submissionId is required' }, { status: 400 });
    }

    const submissions = await getSubmissions(100);
    const submission = submissions.find((s) => s.id === submissionId);

    if (!submission) {
      return NextResponse.json({ error: 'Submission not found' }, { status: 404 });
    }

    const report = await evaluateSubmission(submission);

    return NextResponse.json({ success: true, report });
  } catch (error) {
    console.error('Evaluate error:', error);
    return NextResponse.json({ error: 'Evaluation failed' }, { status: 500 });
  }
}
