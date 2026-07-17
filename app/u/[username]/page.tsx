'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import { ChevronRight, Calendar, FileText, Users, Heart, Edit, Loader2, Award } from 'lucide-react';
import { PromptCard } from '@/components/prompt-card';
import { FollowButton } from '@/components/follow-button';
import { UserBadges, BadgeList } from '@/components/user-badges';
import type { Prompt } from '@/types';

interface UserProfile {
  id: string;
  user_id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  follower_count: number;
  following_count: number;
  prompt_count: number;
  like_count: number;
  created_at: string;
}

interface UserPrompt {
  id: string;
  title: string;
  slug: string;
  content: string;
  description: string | null;
  category: string;
  difficulty: string;
  target_models: string[];
  rating_avg: number;
  save_count: number;
  like_count: number;
  created_at: string;
}

export default function PublicProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [prompts, setPrompts] = useState<UserPrompt[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOwnProfile, setIsOwnProfile] = useState(false);

  useEffect(() => {
    loadProfile();
  }, [username, user]);

  const loadProfile = async () => {
    setIsLoading(true);

    // Get profile by username
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .maybeSingle();

    if (userProfile) {
      setProfile(userProfile as unknown as UserProfile);
      setIsOwnProfile(user?.id === userProfile.user_id);

      // Get user's published prompts
      const { data: userPrompts } = await supabase
        .from('prompts')
        .select(`
          id,
          title,
          slug,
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
        .eq('user_id', userProfile.id)
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .limit(20);

      if (userPrompts) {
        setPrompts(userPrompts as unknown as UserPrompt[]);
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

  if (!profile) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">User not found</h1>
            <p className="text-muted-foreground mb-6">
              The user @{username} doesn't exist or hasn't published any prompts yet.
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
            <span className="text-foreground font-medium">@{profile.username}</span>
          </nav>

          {/* Profile Card */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={profile.avatar_url || undefined} />
                  <AvatarFallback className="text-3xl">
                    {profile.username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                    <h1 className="font-display text-3xl font-bold tracking-tight">
                      {profile.display_name || profile.username}
                    </h1>
                    {isOwnProfile && (
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/dashboard?tab=settings">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit Profile
                        </Link>
                      </Button>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-4">@{profile.username}</p>
                  {profile.bio && (
                    <p className="text-foreground/80 mb-4 max-w-lg">{profile.bio}</p>
                  )}

                  {/* Stats */}
                  <div className="flex items-center justify-center sm:justify-start gap-6 text-sm">
                    <div className="flex flex-col items-center sm:items-start">
                      <span className="font-bold text-lg">{profile.prompt_count || prompts.length}</span>
                      <span className="text-muted-foreground">Prompts</span>
                    </div>
                    <div className="flex flex-col items-center sm:items-start">
                      <span className="font-bold text-lg">{profile.follower_count}</span>
                      <span className="text-muted-foreground">Followers</span>
                    </div>
                    <div className="flex flex-col items-center sm:items-start">
                      <span className="font-bold text-lg">{profile.following_count}</span>
                      <span className="text-muted-foreground">Following</span>
                    </div>
                    <div className="flex flex-col items-center sm:items-start">
                      <span className="font-bold text-lg">{profile.like_count}</span>
                      <span className="text-muted-foreground">Likes</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Follow button for other users */}
              {!isOwnProfile && (
                <div className="flex justify-center sm:justify-end mt-4">
                  <FollowButton
                    targetUserId={profile.user_id}
                    targetProfileId={profile.id}
                    size="md"
                    variant="default"
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="prompts" className="space-y-6">
            <TabsList>
              <TabsTrigger value="prompts" className="gap-2">
                <FileText className="h-4 w-4" />
                Prompts
              </TabsTrigger>
              <TabsTrigger value="badges" className="gap-2">
                <Award className="h-4 w-4" />
                Badges
              </TabsTrigger>
            </TabsList>

            {/* Prompts Tab */}
            <TabsContent value="prompts">
              {prompts.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No published prompts yet</h3>
                    <p className="text-muted-foreground">
                      {isOwnProfile
                        ? "You haven't published any prompts to the library yet."
                        : `@${profile.username} hasn't published any prompts to the library yet.`
                      }
                    </p>
                    {isOwnProfile && (
                      <Button className="mt-4" asChild>
                        <Link href="/generator">Create Your First Prompt</Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {prompts.map((prompt) => (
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
                        likeCount: prompt.like_count || 0,
                        createdAt: prompt.created_at,
                        updatedAt: prompt.created_at,
                      }}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Badges Tab */}
            <TabsContent value="badges">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-accent" />
                    Earned Badges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <UserBadges profileId={profile.id} showAll />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Join date */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 inline mr-1" />
            Joined {new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
