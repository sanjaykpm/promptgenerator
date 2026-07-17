'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/copy-button';
import { Bookmark, Star, Eye, Heart } from 'lucide-react';
import type { Prompt } from '@/types';
import type { Category } from '@/types';

interface PromptCardProps {
  prompt: Prompt;
  showCategory?: boolean;
}

const categoryColors: Record<Category, string> = {
  programming: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  marketing: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  writing: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  seo: 'bg-green-500/10 text-green-600 dark:text-green-400',
  business: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
  education: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
  research: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  resume: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  interview: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  'ai-agents': 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  'image-prompts': 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
  'video-prompts': 'bg-red-500/10 text-red-600 dark:text-red-400',
};

export function PromptCard({ prompt, showCategory = true }: PromptCardProps) {
  const categoryColor = categoryColors[prompt.category] || 'bg-muted text-muted-foreground';
  const previewContent = prompt.content.slice(0, 150) + (prompt.content.length > 150 ? '...' : '');

  return (
    <Card className="group overflow-hidden hover:shadow-md transition-all duration-200 hover:border-accent/50">
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base line-clamp-2 group-hover:text-accent transition-colors">
              <Link href={`/library/prompt/${prompt.id}`}>
                {prompt.title}
              </Link>
            </h3>
          </div>
          {showCategory && (
            <Badge variant="secondary" className={`shrink-0 text-xs ${categoryColor}`}>
              {prompt.category.replace('-', ' ')}
            </Badge>
          )}
        </div>

        {/* Preview */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {prompt.description || previewContent}
        </p>

        {/* AI Model tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {prompt.targetModels.slice(0, 3).map(model => (
            <Badge key={model} variant="outline" className="text-xs">
              {model}
            </Badge>
          ))}
          {prompt.targetModels.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{prompt.targetModels.length - 3}
            </Badge>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {prompt.tags.slice(0, 4).map(tag => (
            <span key={tag} className="text-xs text-muted-foreground">
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
              <span>{prompt.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5" />
              <span>{prompt.likeCount || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bookmark className="h-3.5 w-3.5" />
              <span>{prompt.savedCount}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CopyButton text={prompt.content} label="Copy" variant="ghost" size="sm" />
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/library/prompt/${prompt.id}`}>
                <Eye className="h-3.5 w-3.5 mr-1" />
                View
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
