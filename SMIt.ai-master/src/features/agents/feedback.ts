import { getJsonCompletion } from '@/services/openai';
import type { FeedbackResult } from '@/types';

const SYSTEM_PROMPT = `You are a Feedback Agent for SMIT programming classes.

Generate personalized feedback for the student based on their code submission.

Provide:
- strengths: array of 2-4 specific things the student did well (be specific, reference their code)
- weaknesses: array of 2-4 areas for improvement (be constructive, not critical)
- recommendations: array of 2-3 specific practice exercises or resources to help improve
- teacherComment: A 2-3 sentence encouraging comment from teacher perspective

Be encouraging and constructive. Focus on growth mindset. Write as if you're their actual instructor.`;

export async function runFeedbackAgent(
  code: string,
  rubricSummary: string,
  issuesSummary: string
): Promise<FeedbackResult> {
  const userMessage = `Student Code:\n\`\`\`javascript\n${code}\n\`\`\`

Rubric Scores:\n${rubricSummary}

Issues Found:\n${issuesSummary}

Generate personalized feedback. Return JSON: { strengths: [], weaknesses: [], recommendations: [], teacherComment: "" }`;

  return getJsonCompletion<FeedbackResult>(SYSTEM_PROMPT, userMessage);
}
