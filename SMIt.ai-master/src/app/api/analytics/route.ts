import { NextResponse } from 'next/server';
import { db, schema } from '@/database';
import { desc } from 'drizzle-orm';
import type { ClassAnalytics, EvaluationReport } from '@/types';

export async function GET() {
  try {
    const reports = await db
      .select()
      .from(schema.evaluationReports)
      .orderBy(desc(schema.evaluationReports.createdAt))
      .limit(200);

    const submissions = await db
      .select()
      .from(schema.submissions)
      .orderBy(desc(schema.submissions.submittedAt))
      .limit(200);

    if (reports.length === 0) {
      return NextResponse.json({
        analytics: {
          totalStudents: 0,
          totalSubmissions: 0,
          averageScore: 0,
          commonMistakes: [],
          scoreDistribution: [],
          submissionTrend: [],
          studentPerformances: [],
        } as ClassAnalytics,
      });
    }

    const typedReports = reports as unknown as EvaluationReport[];
    const scores = typedReports.map((r) => r.rubric.total);
    const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

    const studentMap = new Map<string, { name: string; email: string; scores: number[]; grades: string[] }>();
    for (const r of typedReports) {
      const key = r.studentEmail || r.studentName;
      if (!studentMap.has(key)) {
        studentMap.set(key, { name: r.studentName, email: r.studentEmail, scores: [], grades: [] });
      }
      const s = studentMap.get(key)!;
      s.scores.push(r.rubric.total);
      s.grades.push(r.rubric.grade);
    }

    const studentPerformances = Array.from(studentMap.values()).map((s) => ({
      studentName: s.name,
      studentEmail: s.email,
      submissionCount: s.scores.length,
      averageScore: Math.round(s.scores.reduce((a, b) => a + b, 0) / s.scores.length),
      latestGrade: s.grades[s.grades.length - 1],
      recentImprovement: s.scores.length > 1 ? s.scores[s.scores.length - 1] > s.scores[0] : true,
    }));

    const allMistakes = typedReports.flatMap(
      (r) => r.tutorExplanation?.mistakes?.map((m) => m.mistake) || []
    );
    const mistakeCount = new Map<string, number>();
    allMistakes.forEach((m) => mistakeCount.set(m, (mistakeCount.get(m) || 0) + 1));
    const commonMistakes = Array.from(mistakeCount.entries())
      .map(([mistake, count]) => ({ mistake, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const ranges = [
      { label: '90-100 (A)', min: 90, max: 100 },
      { label: '80-89 (B)', min: 80, max: 89 },
      { label: '70-79 (C)', min: 70, max: 79 },
      { label: '60-69 (D)', min: 60, max: 69 },
      { label: '0-59 (F)', min: 0, max: 59 },
    ];
    const scoreDistribution = ranges.map((r) => ({
      range: r.label,
      count: scores.filter((s) => s >= r.min && s <= r.max).length,
    }));

    const dateMap = new Map<string, number>();
    submissions.forEach((s) => {
      const date = new Date(s.submittedAt).toISOString().split('T')[0];
      dateMap.set(date, (dateMap.get(date) || 0) + 1);
    });
    const submissionTrend = Array.from(dateMap.entries())
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const uniqueStudents = new Set(typedReports.map((r) => r.studentEmail || r.studentName));

    const analytics: ClassAnalytics = {
      totalStudents: uniqueStudents.size,
      totalSubmissions: submissions.length,
      averageScore,
      commonMistakes,
      scoreDistribution,
      submissionTrend,
      studentPerformances,
    };

    return NextResponse.json({ analytics });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
