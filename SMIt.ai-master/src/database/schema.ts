import { pgTable, text, integer, timestamp, jsonb, uuid } from 'drizzle-orm/pg-core';

export const submissions = pgTable('submissions', {
  id: uuid('id').defaultRandom().primaryKey(),
  studentName: text('student_name').notNull(),
  studentEmail: text('student_email').notNull(),
  assignmentName: text('assignment_name').notNull(),
  files: jsonb('files').notNull(),
  status: text('status').notNull().default('pending'),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
});

export const evaluationReports = pgTable('evaluation_reports', {
  id: uuid('id').defaultRandom().primaryKey(),
  submissionId: uuid('submission_id').references(() => submissions.id).notNull().unique(),
  studentName: text('student_name').notNull(),
  studentEmail: text('student_email').notNull(),
  assignmentName: text('assignment_name').notNull(),
  structureCheck: jsonb('structure_check').notNull(),
  codeReview: jsonb('code_review').notNull(),
  conceptUnderstanding: jsonb('concept_understanding').notNull(),
  rubric: jsonb('rubric').notNull(),
  correctedCode: text('corrected_code').notNull(),
  tutorExplanation: jsonb('tutor_explanation').notNull(),
  feedback: jsonb('feedback').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
