import { runCodeReviewAgent } from './code-review';
import { runTutorAgent } from './tutor';
import { runRubricAgent } from './rubric';
import { runFeedbackAgent } from './feedback';
import { searchAllCollections } from '@/services/qdrant';
import type {
  AssignmentSubmission,
  EvaluationReport,
  CodeReviewResult,
  RubricResult,
  ConceptScores,
  TutorExplanation,
  FeedbackResult,
  StructureCheck,
  UploadedFile,
} from '@/types';
import { v4 as uuid } from 'uuid';

function checkStructure(files: UploadedFile[]): StructureCheck {
  const fileNames = files.map((f) => f.name.toLowerCase());
  const hasAppJs = fileNames.includes('app.js');
  const hasIndexJs = fileNames.includes('index.js');

  const details: string[] = [];
  if (hasAppJs) details.push('app.js found');
  else details.push('app.js missing');
  if (hasIndexJs) details.push('index.js found');
  else details.push('index.js missing');

  return {
    passed: hasAppJs || hasIndexJs,
    details,
  };
}

function generateCorrectedCode(
  originalCode: string,
  issues: CodeReviewResult['issues']
): string {
  let corrected = originalCode;

  for (const issue of issues) {
    if (issue.recommendation && issue.severity === 'error') {
      corrected = corrected + `\n\n// FIX: ${issue.recommendation}\n`;
    }
  }

  if (!corrected.includes('use strict')) {
    corrected = `'use strict';\n\n${corrected}`;
  }

  return corrected;
}

interface AgentResults {
  codeReview: CodeReviewResult;
  rubric: RubricResult;
  conceptUnderstanding: ConceptScores;
  tutorExplanation: TutorExplanation;
  feedback: FeedbackResult;
}

async function runAllAgents(
  code: string,
  fileName: string
): Promise<AgentResults> {
  const agents = await Promise.allSettled([
    runCodeReviewAgent(code, fileName),
    runRubricAgent(code),
  ]);

  const codeReview = agents[0].status === 'fulfilled'
    ? agents[0].value
    : { issues: [], warnings: [], suggestions: [] };

  const rubricResult = agents[1].status === 'fulfilled'
    ? agents[1].value
    : {
        rubric: {
          logic: 0, code_quality: 0, structure: 0,
          naming: 0, comments: 0, best_practices: 0,
          total: 0, grade: 'F',
        },
        conceptUnderstanding: {
          variables: { score: 0, maxScore: 4, status: 'poor' as const },
          loops: { score: 0, maxScore: 4, status: 'poor' as const },
          functions: { score: 0, maxScore: 4, status: 'poor' as const },
          arrays: { score: 0, maxScore: 4, status: 'poor' as const },
          objects: { score: 0, maxScore: 4, status: 'poor' as const },
        },
      };

  const issuesSummary = JSON.stringify(codeReview.issues.slice(0, 5));
  const rubricSummary = JSON.stringify(rubricResult.rubric);

  const remaining = await Promise.allSettled([
    runTutorAgent(code, issuesSummary),
    runFeedbackAgent(code, rubricSummary, issuesSummary),
  ]);

  const tutorExplanation = remaining[0].status === 'fulfilled'
    ? remaining[0].value
    : { mistakes: [] };

  const feedback = remaining[1].status === 'fulfilled'
    ? remaining[1].value
    : { strengths: [], weaknesses: [], recommendations: [], teacherComment: '' };

  return {
    codeReview,
    rubric: rubricResult.rubric,
    conceptUnderstanding: rubricResult.conceptUnderstanding,
    tutorExplanation,
    feedback,
  };
}

export async function runSupervisorAgent(
  submission: AssignmentSubmission
): Promise<EvaluationReport> {
  const context = await searchAllCollections(
    `${submission.assignmentName} ${submission.studentName}`
  );

  const allCode = submission.files.map((f) => f.content).join('\n\n// === Next File ===\n\n');
  const allFileNames = submission.files.map((f) => f.name).join(', ');

  const structureCheck = checkStructure(submission.files);

  const { codeReview, rubric, conceptUnderstanding, tutorExplanation, feedback } =
    await runAllAgents(allCode, allFileNames);

  const correctedCode = generateCorrectedCode(allCode, codeReview.issues);

  return {
    id: uuid(),
    submissionId: submission.id,
    studentName: submission.studentName,
    studentEmail: submission.studentEmail,
    assignmentName: submission.assignmentName,
    structureCheck,
    codeReview,
    conceptUnderstanding,
    rubric,
    correctedCode,
    tutorExplanation,
    feedback,
    createdAt: new Date().toISOString(),
  };
}
