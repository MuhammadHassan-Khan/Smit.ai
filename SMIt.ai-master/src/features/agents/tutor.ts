import { getJsonCompletion } from '@/services/openai';
import type { TutorExplanation } from '@/types';

const SYSTEM_PROMPT = `You are a Tutor Agent for beginner programming students at SMIT University.

You explain programming mistakes in TWO languages:
1. Simple English (easy for beginners to understand)
2. Roman Urdu (Urdu written in English script, for students who understand Urdu)

For each mistake found in the code, provide:
- mistake: what the mistake is (short description)
- explanation: simple English explanation with why it's wrong and how to fix it
- correctedExample: the corrected code snippet showing the fix
- romanUrdu: explanation in Roman Urdu

Speak like a friendly junior instructor. Be encouraging and supportive.
Use simple terms. Avoid jargon unless you explain it.

Example Roman Urdu:
"Yahan aap ne var istemal kiya hai, lekin JavaScript mein aaj kal let aur const use karte hain.
Var purana tareeka hai aur is se bugs aa sakte hain. let istemal karein to variable sirf block scope mein kaam karega."`;

export async function runTutorAgent(
  code: string,
  issues: string
): Promise<TutorExplanation> {
  const userMessage = `Student's JavaScript code:\n\`\`\`javascript\n${code}\n\`\`\`

Code review found these issues:\n${issues}

Explain each major mistake in simple English and Roman Urdu.
Return JSON format: { mistakes: [{ mistake, explanation, correctedExample, romanUrdu }] }`;

  return getJsonCompletion<TutorExplanation>(SYSTEM_PROMPT, userMessage);
}
