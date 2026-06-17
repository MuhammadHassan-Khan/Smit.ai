'use client';

import type { ClassAnalytics } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, TrendingUp, AlertTriangle } from 'lucide-react';

interface AnalyticsCardsProps {
  analytics: ClassAnalytics | undefined;
  isLoading: boolean;
}

function getScoreColor(score: number) {
  if (score >= 80) return 'text-success';
  if (score >= 60) return 'text-warning';
  return 'text-destructive';
}

function getScoreBg(score: number) {
  if (score >= 80) return 'bg-success/10';
  if (score >= 60) return 'bg-warning/10';
  return 'bg-destructive/10';
}

export function AnalyticsCards({ analytics, isLoading }: AnalyticsCardsProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="border-0 shadow-sm ring-1 ring-border/50">
            <CardHeader className="pb-2">
              <div className="h-4 w-24 animate-pulse rounded bg-muted" />
            </CardHeader>
            <CardContent>
              <div className="h-8 w-16 animate-pulse rounded bg-muted" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const avgScore = analytics?.averageScore ?? 0;

  const items = [
    {
      title: 'Total Students',
      value: analytics?.totalStudents ?? 0,
      icon: Users,
      accent: 'text-info',
      bg: 'bg-info/10',
      gradient: 'from-info/10 to-info/5',
    },
    {
      title: 'Total Submissions',
      value: analytics?.totalSubmissions ?? 0,
      icon: FileText,
      accent: 'text-success',
      bg: 'bg-success/10',
      gradient: 'from-success/10 to-success/5',
    },
    {
      title: 'Average Score',
      value: `${avgScore}%`,
      icon: TrendingUp,
      accent: getScoreColor(avgScore),
      bg: getScoreBg(avgScore),
      gradient: 'from-primary/10 to-primary/5',
    },
    {
      title: 'Common Mistakes',
      value: analytics?.commonMistakes.length ?? 0,
      icon: AlertTriangle,
      accent: 'text-warning',
      bg: 'bg-warning/10',
      gradient: 'from-warning/10 to-warning/5',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Card key={item.title} className="group border-0 shadow-sm ring-1 ring-border/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/[0.03] hover:-translate-y-1" style={{ animationDelay: `${i * 100}ms` }}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {item.title}
            </CardTitle>
            <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} ring-1 ring-primary/5 transition-all duration-300 group-hover:ring-primary/20 group-hover:scale-110`}>
              <item.icon className={`h-4.5 w-4.5 ${item.accent}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold tracking-tight ${item.accent}`}>{item.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function CommonMistakes({ analytics }: { analytics: ClassAnalytics | undefined }) {
  if (!analytics?.commonMistakes.length) {
    return <p className="py-12 text-center text-sm text-muted-foreground">No data yet.</p>;
  }

  return (
    <div className="space-y-2">
      {analytics.commonMistakes.slice(0, 5).map((m, i) => (
        <div key={i} className="flex items-center justify-between rounded-xl border border-warning/10 bg-gradient-to-r from-warning/[0.02] to-transparent px-4 py-3 transition-all duration-200 hover:from-warning/[0.05] hover:shadow-sm ring-1 ring-warning/5">
          <span className="text-sm font-medium">{m.mistake}</span>
          <span className="text-sm font-semibold text-warning">
            {m.count}x
          </span>
        </div>
      ))}
    </div>
  );
}

export function ScoreDistribution({ analytics }: { analytics: ClassAnalytics | undefined }) {
  if (!analytics?.scoreDistribution.length) {
    return <p className="py-8 text-center text-sm text-muted-foreground">No data yet.</p>;
  }

  const maxCount = Math.max(...analytics.scoreDistribution.map((d) => d.count), 1);

  return (
    <div className="space-y-5">
      {analytics.scoreDistribution.map((d) => {
        const rangeNum = parseInt(d.range.split('-')[0] || '0');
        const barColor = rangeNum >= 80 ? 'bg-gradient-to-r from-success to-success/70' : rangeNum >= 60 ? 'bg-gradient-to-r from-warning to-warning/70' : 'bg-gradient-to-r from-destructive to-destructive/70';
        return (
          <div key={d.range} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{d.range}</span>
              <span className="text-muted-foreground">{d.count} students</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-muted to-muted/50 shadow-inner">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${barColor}`}
                style={{ width: `${(d.count / maxCount) * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
