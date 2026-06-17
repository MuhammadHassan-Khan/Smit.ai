'use client';

interface ScoreGaugeProps {
  score: number;
  maxScore?: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ScoreGauge({ score, maxScore = 100, label, size = 'md' }: ScoreGaugeProps) {
  const percentage = Math.min((score / maxScore) * 100, 100);
  const dimensions = size === 'lg' ? 160 : size === 'sm' ? 80 : 120;
  const strokeWidth = size === 'lg' ? 12 : size === 'sm' ? 8 : 10;
  const radius = (dimensions - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const getColor = (pct: number) => {
    if (pct >= 90) return 'text-success';
    if (pct >= 80) return 'text-info';
    if (pct >= 70) return 'text-warning';
    if (pct >= 60) return 'text-orange-500';
    return 'text-destructive';
  };

  const getStrokeColor = (pct: number) => {
    if (pct >= 90) return '#10B981';
    if (pct >= 80) return '#6366F1';
    if (pct >= 70) return '#F59E0B';
    if (pct >= 60) return '#f97316';
    return '#EF4444';
  };

  const getGlowFilter = (pct: number) => {
    if (pct >= 90) return 'drop-shadow(0 0 8px rgba(16,185,129,0.3))';
    if (pct >= 80) return 'drop-shadow(0 0 8px rgba(99,102,241,0.3))';
    return 'none';
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center">
        <svg width={dimensions} height={dimensions} className="-rotate-90" style={{ filter: getGlowFilter(percentage) }}>
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-muted/15"
          />
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            fill="none"
            stroke={getStrokeColor(percentage)}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={`text-3xl font-bold tracking-tight ${getColor(percentage)}`}>
            {score}
          </span>
          <span className="text-xs text-muted-foreground">/ {maxScore}</span>
        </div>
      </div>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}
