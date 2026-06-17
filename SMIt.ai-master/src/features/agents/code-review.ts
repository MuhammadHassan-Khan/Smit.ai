import { getJsonCompletion } from '@/services/openai';
import type { CodeReviewResult } from '@/types';

const SYSTEM_PROMPT = `You are a Code Review Agent for beginner JavaScript programming students at SMIT (Sindh Madressatul Islam University).

Analyze the provided JavaScript code and return a JSON object with:
- issues: array of { type, severity, file, line, message, recommendation }
  types: syntax | logic | structure | naming | quality | best-practice
  severities: error | warning | info
- warnings: array of { file, line, message }
- suggestions: array of { file, line, message, example }

Check for:
1. Syntax errors (missing brackets, semicolons, etc.)
2. Logic errors (incorrect conditions, infinite loops, wrong operators)
3. Variable naming (camelCase, meaningful names)
4. Function naming (descriptive, camelCase)
5. Code structure and organization
6. Code quality (redundancy, complexity, magic numbers)
7. Best practices (let/const usage, strict equality, etc.)

Be thorough but educational. For beginners, focus on clear explanations.`;

export async function runCodeReviewAgent(
  code: string,
  fileName: string
): Promise<CodeReviewResult> {
  const userMessage = `Review this JavaScript code from file "${fileName}":\n\n\`\`\`javascript\n${code}\n\`\`\`

Return a JSON object with { issues: [], warnings: [], suggestions: [] } following the specified format.`;

  return getJsonCompletion<CodeReviewResult>(SYSTEM_PROMPT, userMessage);
}
