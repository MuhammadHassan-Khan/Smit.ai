'use client';

import type { RubricResult } from '@/types';

interface RubricTableProps {
  rubric: RubricResult;
}

const rubricFields: { key: keyof RubricResult; label: string; max: number }[] = [
  { key: 'logic', label: 'Logic', max: 40 },
  { key: 'code_quality', label: 'Code Quality', max: 20 },
  { key: 'structure', label: 'Structure', max: 10 },
  { key: 'naming', label: 'Naming', max: 10 },
  { key: 'comments', label: 'Comments', max: 10 },
  { key: 'best_practices', label: 'Best Practices', max: 10 },
];

function getBarColor(percentage: number) {
  if (percentage >= 80) return 'bg-gradient-to-r from-success to-success/70';
  if (percentage >= 60) return 'bg-gradient-to-r from-warning to-warning/70';
  return 'bg-gradient-to-r from-destructive to-destructive/70';
}

function getGradeColor(grade: string) {
  switch (grade) {
    case 'A': return 'text-success';
    case 'B': return 'text-info';
    case 'C': return 'text-warning';
    case 'D': return 'text-orange-500';
    default: return 'text-destructive';
  }
}

export function RubricTable({ rubric }: RubricTableProps) {
  return (
    <div className="space-y-4">
      {rubricFields.map(({ key, label, max }) => {
        const score = rubric[key] as number;
        const percentage = (score / max) * 100;

        return (
          <div key={key} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{label}</span>
              <span className="text-muted-foreground">
                <span className="font-semibold text-foreground">{score}</span>/{max}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-muted to-muted/50 shadow-inner">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${getBarColor(percentage)}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
      <div className="mt-6 space-y-3 rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 p-5 ring-1 ring-border/50">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">Total</span>
          <span className="text-lg font-bold tracking-tight">
            {rubric.total}/100
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Grade</span>
          <span className={`text-lg font-bold tracking-tight ${getGradeColor(rubric.grade)}`}>
            {rubric.grade}
          </span>
        </div>
      </div>
    </div>
  );
}
