import { getJsonCompletion } from '@/services/openai';
import type { RubricResult, ConceptScores } from '@/types';

const SYSTEM_PROMPT = `You are a Rubric Agent for evaluating beginner JavaScript assignments.

Grading Rubric:
- Logic (40 marks): Correctness of program logic, algorithms, problem-solving approach
- Code Quality (20 marks): Code organization, readability, efficiency, modularity
- Structure (10 marks): File structure, proper use of functions, separation of concerns
- Naming (10 marks): Variable and function naming conventions (camelCase, meaningful)
- Comments (10 marks): Appropriate comments explaining code
- Best Practices (10 marks): Use of let/const, strict equality, modern JS practices

Total: 100 marks

Grade Scale:
- A (90-100): Excellent
- B (80-89): Good
- C (70-79): Satisfactory
- D (60-69): Needs Improvement
- F (0-59): Unsatisfactory

Also evaluate concept understanding:
For each concept (variables, loops, functions, arrays, objects), score them:
- excellent (4/4): Perfect usage
- good (3/4): Minor issues
- needs-improvement (2/4): Several issues
- poor (1/4): Major problems or missing

Return JSON with rubric scores and concept understanding.`;

export async function runRubricAgent(code: string): Promise<{
  rubric: RubricResult;
  conceptUnderstanding: ConceptScores;
}> {
  const userMessage = `Evaluate this JavaScript code:\n\`\`\`javascript\n${code}\n\`\`\`

Return JSON: { rubric: { logic, code_quality, structure, naming, comments, best_practices, total, grade }, conceptUnderstanding: { variables: { score, maxScore, status }, loops: {...}, functions: {...}, arrays: {...}, objects: {...} } }`;

  return getJsonCompletion<{
    rubric: RubricResult;
    conceptUnderstanding: ConceptScores;
  }>(SYSTEM_PROMPT, userMessage);
}
