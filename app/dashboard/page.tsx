'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/lib/supabase';
import {
  Bookmark,
  FolderPlus,
  Settings,
  Sparkles,
  FileText,
  Loader2,
  Clock,
} from 'lucide-react';
import Link from 'next/link';
import type { Prompt } from '@/types';

interface SavedPromptData {
  id: string;
  prompt_id: string;
  notes: string | null;
  created_at: string;
  prompts: Prompt | null;
}

interface Collection {
  id: string;
  name: string;
  description: string | null;
  is_public: boolean;
  created_at: string;
}

export default function DashboardPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const router = useRouter();
  const [savedPrompts, setSavedPrompts] = useState<SavedPromptData[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/sign-in');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;
    setIsLoading(true);

    // Get user's profile first
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!userProfile) {
      setIsLoading(false);
      return;
    }

    // Load saved prompts
    const { data: saved } = await supabase
      .from('saved_prompts')
      .select(`
        id,
        prompt_id,
        notes,
        created_at,
        prompts (
          id,
          title,
          content,
          description,
          category,
          difficulty,
          target_models,
          rating_avg,
          save_count,
          created_at
        )
      `)
      .eq('user_id', userProfile.id)
      .order('created_at', { ascending: false })
      .limit(20);

    if (saved) {
      setSavedPrompts(saved as unknown as SavedPromptData[]);
    }

    // Load collections
    const { data: colls } = await supabase
      .from('collections')
      .select('*')
      .eq('user_id', userProfile.id)
      .order('created_at', { ascending: false });

    if (colls) {
      setCollections(colls);
    }

    setIsLoading(false);
  };

  const handleCreateCollection = async () => {
    if (!newCollectionName.trim() || !user) return;

    setIsCreating(true);
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (userProfile) {
      const { error } = await supabase.from('collections').insert({
        user_id: userProfile.id,
        name: newCollectionName.trim(),
      });

      if (!error) {
        setNewCollectionName('');
        loadDashboardData();
      }
    }
    setIsCreating(false);
  };

  if (authLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold tracking-tight">
              Your Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your saved prompts, collections, and settings
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <Bookmark className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{savedPrompts.length}</p>
                    <p className="text-sm text-muted-foreground">Saved Prompts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <FolderPlus className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{collections.length}</p>
                    <p className="text-sm text-muted-foreground">Collections</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <Sparkles className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">0</p>
                    <p className="text-sm text-muted-foreground">Generated Today</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="saved" className="space-y-6">
            <TabsList>
              <TabsTrigger value="saved" className="gap-2">
                <Bookmark className="h-4 w-4" />
                Saved
              </TabsTrigger>
              <TabsTrigger value="collections" className="gap-2">
                <FolderPlus className="h-4 w-4" />
                Collections
              </TabsTrigger>
            </TabsList>

            {/* Saved Prompts Tab */}
            <TabsContent value="saved">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : savedPrompts.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No saved prompts yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Save prompts from the library or generate your own
                    </p>
                    <Button asChild>
                      <a href="/library">Browse Library</a>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedPrompts.map((sp) => (
                    <Card key={sp.id} className="group">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-semibold text-sm line-clamp-2">
                            {sp.prompts?.title || 'Untitled Prompt'}
                          </h4>
                          <Badge variant="secondary" className="text-xs shrink-0">
                            {sp.prompts?.category}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                          {sp.prompts?.description || sp.prompts?.content?.slice(0, 100)}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {new Date(sp.created_at).toLocaleDateString()}
                          </div>
                          <Button variant="ghost" size="sm" asChild>
                            <a href={`/library/prompt/${sp.prompt_id}`}>View</a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Collections Tab */}
            <TabsContent value="collections">
              {/* Create new collection */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-base">Create New Collection</CardTitle>
                  <CardDescription>
                    Organize your prompts into custom collections
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Collection name..."
                      value={newCollectionName}
                      onChange={(e) => setNewCollectionName(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={handleCreateCollection} disabled={isCreating || !newCollectionName.trim()}>
                      {isCreating ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Create'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Collections list */}
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : collections.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <FolderPlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No collections yet</h3>
                    <p className="text-muted-foreground">
                      Create a collection to organize your favorite prompts
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {collections.map((collection) => (
                    <Card key={collection.id} className="group hover:shadow-md transition-shadow">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-semibold">{collection.name}</h4>
                          {collection.is_public && (
                            <Badge variant="outline" className="text-xs">Public</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {collection.description || 'No description'}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {new Date(collection.created_at).toLocaleDateString()}
                          </span>
                          <Button variant="ghost" size="sm">View</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Quick Actions */}
          <div className="mt-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-4">
                  <Button variant="outline" asChild>
                    <Link href="/settings">
                      <Settings className="h-4 w-4 mr-2" />
                      Account Settings
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/generator">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate New Prompt
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/library">
                      <FileText className="h-4 w-4 mr-2" />
                      Browse Library
                    </Link>
                  </Button>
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
