'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import { Trophy, TrendingUp, Star, Heart, FileText, Users, Loader2, Medal, Flame, Crown, Award, Rocket } from 'lucide-react';
import Link from 'next/link';
import { PromptCard } from '@/components/prompt-card';
import type { Prompt } from '@/types';

interface TopUser {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  follower_count: number;
  prompt_count: number;
  like_count: number;
}

interface TopPrompt {
  id: string;
  title: string;
  content: string;
  description: string | null;
  category: string;
  difficulty: string;
  target_models: string[];
  rating_avg: number;
  save_count: number;
  like_count: number;
  created_at: string;
  profiles: {
    username: string;
    display_name: string | null;
    avatar_url: string | null;
  } | null;
}

export default function LeaderboardPage() {
  const [topCreators, setTopCreators] = useState<TopUser[]>([]);
  const [topPrompts, setTopPrompts] = useState<TopPrompt[]>([]);
  const [trendingPrompts, setTrendingPrompts] = useState<TopPrompt[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    setIsLoading(true);

    // Top creators by followers
    const { data: creators } = await supabase
      .from('profiles')
      .select('id, username, display_name, avatar_url, follower_count, prompt_count, like_count')
      .gt('prompt_count', 0)
      .order('follower_count', { ascending: false })
      .limit(10);

    if (creators) {
      setTopCreators(creators);
    }

    // Top rated prompts
    const { data: prompts } = await supabase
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
        created_at,
        profiles (
          username,
          display_name,
          avatar_url
        )
      `)
      .eq('is_published', true)
      .gte('rating_count', 3)
      .order('rating_avg', { ascending: false })
      .order('rating_count', { ascending: false })
      .limit(12);

    if (prompts) {
      setTopPrompts(prompts as unknown as TopPrompt[]);
    }

    // Trending prompts (most likes in recent period)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data: trending } = await supabase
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
        created_at,
        profiles (
          username,
          display_name,
          avatar_url
        )
      `)
      .eq('is_published', true)
      .gte('created_at', thirtyDaysAgo.toISOString())
      .order('like_count', { ascending: false })
      .limit(12);

    if (trending) {
      setTrendingPrompts(trending as unknown as TopPrompt[]);
    }

    setIsLoading(false);
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
    return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
  };

  const getRankBg = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400/10 to-amber-400/10 border-yellow-400/30';
    if (rank === 2) return 'bg-gradient-to-r from-gray-400/10 to-gray-500/10 border-gray-400/30';
    if (rank === 3) return 'bg-gradient-to-r from-amber-600/10 to-amber-700/10 border-amber-600/30';
    return '';
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl">
          {/* Page header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-accent/10 text-accent mb-4">
              <Trophy className="h-8 w-8" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Leaderboard
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
              Discover the top creators and most popular prompts in our community
            </p>
          </div>

          <Tabs defaultValue="creators" className="space-y-6">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="creators" className="gap-2">
                <Users className="h-4 w-4" />
                Creators
              </TabsTrigger>
              <TabsTrigger value="top" className="gap-2">
                <Star className="h-4 w-4" />
                Top Rated
              </TabsTrigger>
              <TabsTrigger value="trending" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                Trending
              </TabsTrigger>
            </TabsList>

            {/* Top Creators */}
            <TabsContent value="creators">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="max-w-3xl mx-auto space-y-3">
                  {topCreators.map((user, index) => (
                    <Link
                      key={user.id}
                      href={`/u/${user.username}`}
                      className={`block p-4 rounded-lg border transition-all hover:shadow-md ${getRankBg(index + 1)}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 flex justify-center">
                          {getRankIcon(index + 1)}
                        </div>
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={user.avatar_url || undefined} />
                          <AvatarFallback>
                            {user.username.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">
                            {user.display_name || user.username}
                          </p>
                          <p className="text-sm text-muted-foreground">@{user.username}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <FileText className="h-4 w-4" />
                            <span>{user.prompt_count} prompts</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>{user.follower_count} followers</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            <span>{user.like_count} likes</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}

                  {topCreators.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      No creators found. Be the first to publish prompts!
                    </div>
                  )}
                </div>
              )}
            </TabsContent>

            {/* Top Rated */}
            <TabsContent value="top">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                    <Star className="h-4 w-4" />
                    <span className="text-sm">Prompts with highest average rating (minimum 3 ratings)</span>
                  </div>
                  {topPrompts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {topPrompts.map((prompt) => (
                        <PromptCard
                          key={prompt.id}
                          prompt={{
                            id: prompt.id,
                            title: prompt.title,
                            content: prompt.content,
                            description: prompt.description || undefined,
                            category: prompt.category as Prompt['category'],
                            tags: [],
                            targetModels: prompt.target_models as Prompt['targetModels'],
                            difficulty: prompt.difficulty as Prompt['difficulty'],
                            authorId: '',
                            rating: prompt.rating_avg || 0,
                            savedCount: prompt.save_count,
                            likeCount: prompt.like_count,
                            createdAt: prompt.created_at,
                            updatedAt: prompt.created_at,
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      No rated prompts yet. Rate some prompts to see them here!
                    </div>
                  )}
                </>
              )}
            </TabsContent>

            {/* Trending */}
            <TabsContent value="trending">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                    <Flame className="h-4 w-4" />
                    <span className="text-sm">Most liked prompts from the last 30 days</span>
                  </div>
                  {trendingPrompts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {trendingPrompts.map((prompt) => (
                        <PromptCard
                          key={prompt.id}
                          prompt={{
                            id: prompt.id,
                            title: prompt.title,
                            content: prompt.content,
                            description: prompt.description || undefined,
                            category: prompt.category as Prompt['category'],
                            tags: [],
                            targetModels: prompt.target_models as Prompt['targetModels'],
                            difficulty: prompt.difficulty as Prompt['difficulty'],
                            authorId: '',
                            rating: prompt.rating_avg || 0,
                            savedCount: prompt.save_count,
                            likeCount: prompt.like_count,
                            createdAt: prompt.created_at,
                            updatedAt: prompt.created_at,
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      No trending prompts yet. Like some prompts to see them here!
                    </div>
                  )}
                </>
              )}
            </TabsContent>
          </Tabs>

          {/* Badges Section */}
          <div className="mt-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-accent" />
                  Available Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Earn badges by contributing to the community. Publish prompts, get likes, help others!
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {[
                    { name: 'First Prompt', icon: FileText, tier: 'bronze' },
                    { name: 'Prompt Master', icon: Award, tier: 'silver' },
                    { name: 'Prompt Legend', icon: Crown, tier: 'gold' },
                    { name: 'Community Favorite', icon: Heart, tier: 'silver' },
                    { name: 'Viral Hit', icon: TrendingUp, tier: 'gold' },
                    { name: 'Early Adopter', icon: Rocket, tier: 'gold' },
                  ].map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <div
                        key={badge.name}
                        className={`p-3 rounded-lg bg-gradient-to-br ${tierColors[badge.tier]} text-white text-center`}
                      >
                        <Icon className="h-5 w-5 mx-auto mb-1" />
                        <p className="text-xs font-medium">{badge.name}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const tierColors: Record<string, string> = {
  bronze: 'from-amber-600 to-amber-700',
  silver: 'from-gray-400 to-gray-500',
  gold: 'from-yellow-400 to-yellow-500',
  platinum: 'from-cyan-400 to-cyan-500',
};
