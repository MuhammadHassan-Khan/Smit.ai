export interface AssignmentSubmission {
  id: string;
  studentName: string;
  studentEmail: string;
  assignmentName: string;
  files: UploadedFile[];
  submittedAt: string;
  status: 'pending' | 'evaluating' | 'completed' | 'error';
}

export interface UploadedFile {
  name: string;
  content: string;
  path: string;
}

export interface CodeReviewResult {
  issues: CodeIssue[];
  warnings: CodeWarning[];
  suggestions: CodeSuggestion[];
}

export interface CodeIssue {
  type: 'syntax' | 'logic' | 'structure' | 'naming' | 'quality' | 'best-practice';
  severity: 'error' | 'warning' | 'info';
  file: string;
  line: number;
  message: string;
  recommendation: string;
}

export interface CodeWarning {
  file: string;
  line: number;
  message: string;
}

export interface CodeSuggestion {
  file: string;
  line: number;
  message: string;
  example: string;
}

export interface TutorExplanation {
  mistakes: MistakeExplanation[];
}

export interface MistakeExplanation {
  mistake: string;
  explanation: string;
  correctedExample: string;
  romanUrdu: string;
}

export interface RubricResult {
  logic: number;
  code_quality: number;
  structure: number;
  naming: number;
  comments: number;
  best_practices: number;
  total: number;
  grade: string;
}

export interface FeedbackResult {
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  teacherComment: string;
}

export interface ConceptScores {
  variables: ConceptScore;
  loops: ConceptScore;
  functions: ConceptScore;
  arrays: ConceptScore;
  objects: ConceptScore;
}

export interface ConceptScore {
  score: number;
  maxScore: number;
  status: 'excellent' | 'good' | 'needs-improvement' | 'poor';
}

export type ConceptStatus = 'excellent' | 'good' | 'needs-improvement' | 'poor';

export interface StructureCheck {
  passed: boolean;
  details: string[];
}

export interface EvaluationReport {
  id: string;
  submissionId: string;
  studentName: string;
  studentEmail: string;
  assignmentName: string;
  structureCheck: StructureCheck;
  codeReview: CodeReviewResult;
  conceptUnderstanding: ConceptScores;
  rubric: RubricResult;
  correctedCode: string;
  tutorExplanation: TutorExplanation;
  feedback: FeedbackResult;
  createdAt: string;
}

export interface QdrantContext {
  notes: string[];
  assignments: string[];
  rubrics: string[];
  feedbackExamples: string[];
  commonMistakes: string[];
}

export interface AgentContext {
  assignment: AssignmentSubmission;
  code: string;
  context: QdrantContext;
}

export interface StudentSummary {
  totalSubmissions: number;
  averageScore: number;
  latestGrade: string;
  recentSubmissions: EvaluationReport[];
}

export interface ClassAnalytics {
  totalStudents: number;
  totalSubmissions: number;
  averageScore: number;
  commonMistakes: { mistake: string; count: number }[];
  scoreDistribution: { range: string; count: number }[];
  submissionTrend: { date: string; count: number }[];
  studentPerformances: StudentPerformance[];
}

export interface StudentPerformance {
  studentName: string;
  studentEmail: string;
  submissionCount: number;
  averageScore: number;
  latestGrade: string;
  recentImprovement: boolean;
}

export interface UploadFormData {
  studentName: string;
  studentEmail: string;
  assignmentName: string;
  files: File[];
}
