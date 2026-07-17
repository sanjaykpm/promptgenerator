'use client';

import { Badge } from '@/components/ui/badge';
import type { PromptScore } from '@/lib/promptEngine';

interface PromptScoreBadgeProps {
  score: PromptScore;
  size?: 'sm' | 'md' | 'lg';
}

export function PromptScoreBadge({ score, size = 'md' }: PromptScoreBadgeProps) {
  const overallScore = score.overall;
  const variant = overallScore >= 80 ? 'success' : overallScore >= 60 ? 'warning' : 'destructive';
  const label = overallScore >= 85 ? 'Excellent' : overallScore >= 70 ? 'Good' : 'Needs Work';

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <div className="flex items-center gap-3">
      <Badge variant={variant} className={sizeClasses[size]}>
        {label}: {overallScore}/100
      </Badge>
      <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
        <ScoreIndicator label="Clarity" value={score.clarity} />
        <ScoreIndicator label="Specificity" value={score.specificity} />
        <ScoreIndicator label="Context" value={score.context} />
        <ScoreIndicator label="Action" value={score.actionability} />
      </div>
    </div>
  );
}

function ScoreIndicator({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className="opacity-70">{label}:</span>
      <span className={value >= 80 ? 'text-success' : value >= 60 ? 'text-warning' : 'text-destructive'}>
        {value}
      </span>
    </div>
  );
}
