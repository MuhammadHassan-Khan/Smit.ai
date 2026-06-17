import { db, schema } from '@/database';
import { runSupervisorAgent } from '@/features/agents/supervisor';
import type { AssignmentSubmission, EvaluationReport } from '@/types';
import { v4 as uuid } from 'uuid';
import { eq } from 'drizzle-orm';

export async function createSubmission(data: {
  studentName: string;
  studentEmail: string;
  assignmentName: string;
  files: { name: string; content: string; path: string }[];
}): Promise<AssignmentSubmission> {
  const submission: AssignmentSubmission = {
    id: uuid(),
    studentName: data.studentName,
    studentEmail: data.studentEmail,
    assignmentName: data.assignmentName,
    files: data.files,
    submittedAt: new Date().toISOString(),
    status: 'pending',
  };

  try {
    await db.insert(schema.submissions).values({
      id: submission.id,
      studentName: submission.studentName,
      studentEmail: submission.studentEmail,
      assignmentName: submission.assignmentName,
      files: submission.files as any,
      status: submission.status,
      submittedAt: new Date(submission.submittedAt),
    });
  } catch (err) {
    console.error('DB insert error:', err);
  }

  return submission;
}

export async function evaluateSubmission(
  submission: AssignmentSubmission
): Promise<EvaluationReport> {
  await db
    .update(schema.submissions)
    .set({ status: 'evaluating' })
    .where(eq(schema.submissions.id, submission.id))
    .catch(() => {});

  const report = await runSupervisorAgent(submission);

  try {
    await db.insert(schema.evaluationReports).values({
      id: report.id,
      submissionId: report.submissionId,
      studentName: report.studentName,
      studentEmail: report.studentEmail,
      assignmentName: report.assignmentName,
      structureCheck: report.structureCheck as any,
      codeReview: report.codeReview as any,
      conceptUnderstanding: report.conceptUnderstanding as any,
      rubric: report.rubric as any,
      correctedCode: report.correctedCode,
      tutorExplanation: report.tutorExplanation as any,
      feedback: report.feedback as any,
      createdAt: new Date(report.createdAt),
    });

    await db
      .update(schema.submissions)
      .set({ status: 'completed' })
      .where(eq(schema.submissions.id, submission.id));
  } catch (err) {
    console.error('DB insert report error:', err);
    await db
      .update(schema.submissions)
      .set({ status: 'error' })
      .where(eq(schema.submissions.id, submission.id));
  }

  return report;
}

export async function getEvaluationReport(
  submissionId: string
): Promise<EvaluationReport | null> {
  try {
    const result = await db
      .select()
      .from(schema.evaluationReports)
      .where(eq(schema.evaluationReports.submissionId, submissionId))
      .limit(1);
    return (result[0] as unknown as EvaluationReport) || null;
  } catch {
    return null;
  }
}

export async function getSubmissions(limit = 50): Promise<AssignmentSubmission[]> {
  try {
    const result = await db
      .select()
      .from(schema.submissions)
      .orderBy(schema.submissions.submittedAt)
      .limit(limit);
    return result as unknown as AssignmentSubmission[];
  } catch {
    return [];
  }
}

export async function getStudentSubmissions(
  email: string
): Promise<AssignmentSubmission[]> {
  try {
    const result = await db
      .select()
      .from(schema.submissions)
      .where(eq(schema.submissions.studentEmail, email))
      .orderBy(schema.submissions.submittedAt)
      .limit(20);
    return result as unknown as AssignmentSubmission[];
  } catch {
    return [];
  }
}
