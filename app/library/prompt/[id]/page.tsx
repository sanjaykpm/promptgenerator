'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CopyButton } from '@/components/copy-button';
import { PromptCard } from '@/components/prompt-card';
import { PromptActions } from '@/components/prompt-actions';
import { CommentsSection } from '@/components/comments-section';
import { FollowButton } from '@/components/follow-button';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Star,
  User,
  Share2,
  RefreshCcw,
  Loader2,
  Eye,
} from 'lucide-react';
import type { Prompt } from '@/types';
import { mockPrompts, mockCategories } from '@/lib/mockData';

interface PromptData {
  id: string;
  title: string;
  content: string;
  description: string | null;
  category: string;
  difficulty: string;
  target_models: string[];
  rating_avg: number;
  rating_count: number;
  save_count: number;
  like_count: number;
  view_count: number;
  is_published: boolean;
  created_at: string;
  user_id: string | null;
  profiles: {
    id: string;
    username: string;
    display_name: string | null;
    avatar_url: string | null;
    user_id: string;
  } | null;
}

export default function PromptDetailPage() {
  const params = useParams();
  const promptId = params.id as string;
  const { user } = useAuth();

  const [prompt, setPrompt] = useState<PromptData | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [relatedPrompts, setRelatedPrompts] = useState<Prompt[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    loadPrompt();
  }, [promptId]);

  const loadPrompt = async () => {
    setIsLoading(true);

    // Try to load from Supabase first
    const { data, error } = await supabase
      .from('prompts')
      .select(`
        id,
        title,
        content,
        description,
        category,
        difficulty,
        target_models,
        rating_avg,
        rating_count,
        save_count,
        like_count,
        view_count,
        is_published,
        created_at,
        user_id,
        profiles (
          id,
          username,
          display_name,
          avatar_url,
          user_id
        )
      `)
      .eq('id', promptId)
      .maybeSingle();

    if (data) {
      setPrompt(data as unknown as PromptData);

      // Load tags
      const { data: tagData } = await supabase
        .from('prompt_tags')
        .select('tags (name)')
        .eq('prompt_id', promptId);

      if (tagData) {
        setTags(tagData.map((t: any) => t.tags?.name).filter(Boolean));
      }

      // Load related prompts
      const { data: related } = await supabase
        .from('prompts')
        .select(`
          id,
          title,
          content,
          description,
          category,
          difficulty,
          target_models,
          rating_avg,
          save_count,
          like_count,
          created_at
        `)
        .eq('category', data.category)
        .eq('is_published', true)
        .neq('id', promptId)
        .limit(4);

      if (related) {
        setRelatedPrompts(related.map((r: any) => ({
          id: r.id,
          title: r.title,
          content: r.content,
          description: r.description || undefined,
          category: r.category as Prompt['category'],
          tags: [],
          targetModels: r.target_models as Prompt['targetModels'],
          difficulty: r.difficulty as Prompt['difficulty'],
          authorId: '',
          rating: r.rating_avg || 0,
          savedCount: r.save_count,
          likeCount: r.like_count,
          createdAt: r.created_at,
          updatedAt: r.created_at,
        })));
      }

      // Note: View count would be incremented via a database trigger or edge function
    } else {
      // Fallback to mock data
      const mockPrompt = mockPrompts.find(p => p.id === promptId);
      if (mockPrompt) {
        const mockAuthor = mockAuthors.find(a => a.id === mockPrompt.authorId);
        setPrompt({
          id: mockPrompt.id,
          title: mockPrompt.title,
          content: mockPrompt.content,
          description: mockPrompt.description || null,
          category: mockPrompt.category,
          difficulty: mockPrompt.difficulty,
          target_models: mockPrompt.targetModels,
          rating_avg: mockPrompt.rating,
          rating_count: 10,
          save_count: mockPrompt.savedCount,
          like_count: 0,
          view_count: 0,
          is_published: true,
          created_at: mockPrompt.createdAt as string,
          user_id: null,
          profiles: mockAuthor ? {
            id: mockAuthor.id,
            username: mockAuthor.username,
            display_name: mockAuthor.name,
            avatar_url: mockAuthor.avatar || null,
            user_id: mockAuthor.id,
          } : null,
        });
        setTags(mockPrompt.tags);
        setRelatedPrompts(
          mockPrompts
            .filter(p => p.category === mockPrompt.category && p.id !== mockPrompt.id)
            .slice(0, 4)
            .map(p => ({ ...p, likeCount: 0 } as Prompt))
        );
      } else {
        setNotFound(true);
      }
    }

    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </main>
        <Footer />
      </div>
    );
  }

  if (notFound || !prompt) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Prompt not found</h1>
            <p className="text-muted-foreground mb-6">
              This prompt may have been removed or doesn't exist.
            </p>
            <Button asChild>
              <Link href="/library">Browse Library</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const category = mockCategories[prompt.category as keyof typeof mockCategories];
  const createdAt = new Date(prompt.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: prompt.title, url });
      } catch {
        // User cancelled or share failed
      }
    } else {
      await navigator.clipboard.writeText(url);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-4xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/library" className="hover:text-foreground">Library</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href={`/library/${prompt.category}`} className="hover:text-foreground">
              {category?.name}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {prompt.title}
            </span>
          </nav>

          {/* Back button */}
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/library/${prompt.category}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to {category?.name}
              </Link>
            </Button>
          </div>

          {/* Main content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main prompt content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge variant="secondary">
                    {category?.name}
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {prompt.difficulty}
                  </Badge>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                  {prompt.title}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {prompt.description}
                </p>
              </div>

              {/* Stats and metadata */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <span className="font-medium text-foreground">{(prompt.rating_avg || 0).toFixed(1)}</span>
                  <span>({prompt.rating_count} ratings)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Eye className="h-4 w-4" />
                  <span>{prompt.view_count} views</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{createdAt}</span>
                </div>
              </div>

              {/* Target models */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">For:</span>
                {prompt.target_models?.map((model: string) => (
                  <Badge key={model} variant="outline">
                    {model}
                  </Badge>
                ))}
              </div>

              {/* Prompt content */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Prompt</CardTitle>
                    <CopyButton text={prompt.content} label="Copy Prompt" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg bg-muted/50 border p-4 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                    {prompt.content}
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="space-y-4">
                <PromptActions
                  promptId={prompt.id}
                  likeCount={prompt.like_count}
                  saveCount={prompt.save_count}
                  ratingAvg={prompt.rating_avg || 0}
                />

                <div className="flex flex-wrap gap-3">
                  <CopyButton text={prompt.content} label="Copy to Clipboard" variant="default" />
                  <Button variant="outline" onClick={handleShare}>
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/optimizer">
                      <RefreshCcw className="h-4 w-4 mr-2" />
                      Optimize This
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Tags */}
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <Link
                      key={tag}
                      href={`/library?search=${tag}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              )}

              {/* Comments section */}
              <CommentsSection promptId={prompt.id} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Author card */}
              {prompt.profiles && (
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={prompt.profiles.avatar_url || undefined} />
                        <AvatarFallback>
                          {prompt.profiles.username.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">
                          {prompt.profiles.display_name || prompt.profiles.username}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          @{prompt.profiles.username}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" asChild>
                        <Link href={`/u/${prompt.profiles.username}`}>
                          View Profile
                        </Link>
                      </Button>
                      {prompt.profiles.user_id !== user?.id && (
                        <FollowButton
                          targetUserId={prompt.profiles.user_id}
                          targetProfileId={prompt.profiles.id}
                          size="sm"
                        />
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick tips */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Tips for This Prompt</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>Replace placeholders in brackets with your specific details</li>
                    <li>Adjust the tone based on your needs</li>
                    <li>Add constraints specific to your use case</li>
                    <li>Request output in your preferred format</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related prompts */}
          {relatedPrompts.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold mb-6">Related Prompts</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedPrompts.map(relatedPrompt => (
                  <PromptCard
                    key={relatedPrompt.id}
                    prompt={relatedPrompt}
                    showCategory={false}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Import mockAuthors for fallback
import { mockAuthors } from '@/lib/mockData';
