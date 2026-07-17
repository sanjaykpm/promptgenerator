'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CopyButton } from '@/components/copy-button';
import { PromptScoreBadge } from '@/components/prompt-score-badge';
import { OptimizerLoadingSkeleton } from '@/components/loading-skeleton';
import { optimizePrompt, type OptimizationOutput } from '@/lib/promptEngine';
import { AI_MODELS, type AIModelId } from '@/lib/constants';
import { Wand2, ArrowDown, CheckCircle, AlertCircle, ChevronRight, Zap, Info } from 'lucide-react';

export default function OptimizerPage() {
  const [originalPrompt, setOriginalPrompt] = useState('');
  const [targetModel, setTargetModel] = useState<string>('');
  const [result, setResult] = useState<OptimizationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!originalPrompt.trim()) {
      setError('Please enter a prompt to optimize');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    // Simulate async optimization (in real implementation, this would be an API call)
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const output = optimizePrompt({
        originalPrompt,
        targetModel: targetModel as AIModelId | undefined,
      });
      setResult(output);
    } catch (err) {
      setError('An error occurred during optimization. Please try again.');
      console.error('Optimization error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const appliedImprovements = result?.improvements.filter(i => i.applied) || [];
  const suggestedImprovements = result?.improvements.filter(i => !i.applied) || [];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-4xl">
          {/* Page header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-accent/10 text-accent mb-4">
              <Wand2 className="h-8 w-8" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Prompt Optimizer
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
              Paste your existing prompt and get an improved version with specific suggestions for making it more effective.
            </p>
          </div>

          {/* Input section */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Your Original Prompt</CardTitle>
              <CardDescription>
                Enter the prompt you want to improve. The optimizer will analyze it for weaknesses and generate an enhanced version.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Optional target model */}
              <div className="space-y-2">
                <Label htmlFor="targetModel">Target AI Model (Optional)</Label>
                <Select value={targetModel} onValueChange={setTargetModel}>
                  <SelectTrigger id="targetModel">
                    <SelectValue placeholder="Select AI model for optimization" />
                  </SelectTrigger>
                  <SelectContent>
                    {AI_MODELS.map(model => (
                      <SelectItem key={model.id} value={model.id}>
                        {model.name}
                        <span className="text-xs text-muted-foreground ml-2">({model.provider})</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  <Info className="h-3 w-3 inline mr-1" />
                  Selecting a model will apply model-specific optimizations
                </p>
              </div>

              {/* Original prompt input */}
              <div className="space-y-2">
                <Label htmlFor="originalPrompt">Prompt to Optimize *</Label>
                <Textarea
                  id="originalPrompt"
                  placeholder="Paste your existing prompt here. It can be rough, incomplete, or just an idea you want to improve..."
                  className="min-h-[180px]"
                  value={originalPrompt}
                  onChange={(e) => setOriginalPrompt(e.target.value)}
                />
                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}
              </div>

              {/* Optimize button */}
              <Button
                onClick={handleOptimize}
                size="lg"
                className="w-full"
                disabled={isLoading || !originalPrompt.trim()}
              >
                {isLoading ? (
                  <>
                    <Zap className="h-5 w-5 mr-2 animate-pulse" />
                    Analyzing and Optimizing...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-5 w-5 mr-2" />
                    Optimize Prompt
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Loading state */}
          {isLoading && <OptimizerLoadingSkeleton />}

          {/* Results */}
          {result && !isLoading && (
            <div className="space-y-6">
              {/* Score comparison */}
              <div className="flex items-center justify-center gap-4 sm:gap-8">
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Before</p>
                  <PromptScoreBadge score={result.scoreBefore} size="lg" />
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-muted">
                    <ArrowDown className="h-5 w-5 text-accent" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground mb-2">After</p>
                  <PromptScoreBadge score={result.scoreAfter} size="lg" />
                </div>
              </div>

              {/* Original prompt card */}
              <Card className="border-muted">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Original Prompt</CardTitle>
                    <Badge variant="secondary">
                      Score: {result.scoreBefore.overall}/100
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg bg-muted/50 border p-4 font-mono text-sm whitespace-pre-wrap">
                    {originalPrompt}
                  </div>
                </CardContent>
              </Card>

              {/* Optimized prompt card */}
              <Card className="border-accent">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">Optimized Prompt</CardTitle>
                      <Badge variant="accent">
                        +{result.scoreAfter.overall - result.scoreBefore.overall} points
                      </Badge>
                    </div>
                    <CopyButton text={result.optimizedPrompt} label="Copy" variant="outline" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg bg-accent/5 border border-accent/30 p-4 font-mono text-sm whitespace-pre-wrap">
                    {result.optimizedPrompt}
                  </div>
                </CardContent>
              </Card>

              {/* Improvements */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Improvements Made</CardTitle>
                  <CardDescription>
                    These specific changes were applied to improve your prompt
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {appliedImprovements.map((improvement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-lg bg-success/10 border border-success/30"
                      >
                        <CheckCircle className="h-5 w-5 text-success mt-0.5 shrink-0" />
                        <div>
                          <p className="font-medium text-sm">
                            {improvement.type.charAt(0).toUpperCase() + improvement.type.slice(1).replace('-', ' ')}
                          </p>
                          <p className="text-sm text-muted-foreground">{improvement.description}</p>
                        </div>
                      </li>
                    ))}
                    {suggestedImprovements.map((improvement, idx) => (
                      <li
                        key={`suggested-${idx}`}
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted border"
                      >
                        <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                        <div>
                          <p className="font-medium text-sm">
                            {improvement.type.charAt(0).toUpperCase() + improvement.type.slice(1).replace('-', ' ')} (Suggested)
                          </p>
                          <p className="text-sm text-muted-foreground">{improvement.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Tips for further improvement */}
              <div className="rounded-lg border bg-card p-6 text-center">
                <h3 className="font-semibold mb-2">Want even better results?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Try the generator for prompts built from scratch, or add more specific details and optimize again.
                </p>
                <Button variant="outline" onClick={() => window.location.href = '/generator'}>
                  Try the Generator
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
