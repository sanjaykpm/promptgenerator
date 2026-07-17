'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CopyButton } from '@/components/copy-button';
import { PromptScoreBadge } from '@/components/prompt-score-badge';
import { RefreshCw, Bookmark, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { GenerationOutput } from '@/lib/promptEngine';

interface PromptResultCardProps {
  result: GenerationOutput;
  onRegenerate?: () => void;
  onSave?: () => void;
  isRegenerating?: boolean;
  isSaving?: boolean;
}

export function PromptResultCard({
  result,
  onRegenerate,
  onSave,
  isRegenerating,
  isSaving,
}: PromptResultCardProps) {
  const [showFullPrompt, setShowFullPrompt] = useState(false);
  const isLongPrompt = result.prompt.length > 500;
  const displayPrompt = showFullPrompt
    ? result.prompt
    : result.prompt.slice(0, 500) + (isLongPrompt ? '...' : '');

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg font-semibold">Generated Prompt</CardTitle>
            <div className="flex items-center gap-1.5">
              <Badge variant="secondary">{result.model}</Badge>
              <Badge variant="outline">{result.useCase}</Badge>
            </div>
          </div>
          <PromptScoreBadge score={result.score} size="sm" />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Prompt display */}
        <div className="relative rounded-lg bg-muted/50 border p-4 font-mono text-sm whitespace-pre-wrap">
          <div className="absolute top-3 right-3">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-accent text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
          </div>
          <p className="pr-10">{displayPrompt}</p>
        </div>

        {/* Show more/less toggle */}
        {isLongPrompt && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFullPrompt(!showFullPrompt)}
            className="w-full"
          >
            {showFullPrompt ? (
              <>
                <ChevronUp className="h-4 w-4 mr-2" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-2" />
                Show Full Prompt
              </>
            )}
          </Button>
        )}

        {/* Suggestions */}
        {result.suggestions.length > 0 && (
          <div className="rounded-lg border bg-card p-3">
            <p className="text-sm font-medium mb-2">Suggestions for improvement:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              {result.suggestions.map((suggestion, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <CopyButton text={result.prompt} label="Copy Prompt" />

          {onRegenerate && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRegenerate}
              disabled={isRegenerating}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isRegenerating ? 'animate-spin' : ''}`} />
              Regenerate
            </Button>
          )}

          {onSave && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onSave}
              disabled={isSaving}
            >
              <Bookmark className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Prompt'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
