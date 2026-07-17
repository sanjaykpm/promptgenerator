'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { LoadingSkeleton } from '@/components/loading-skeleton';
import { supabase } from '@/lib/supabase';
import { useDebounce } from '@/hooks/use-debounce';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  SortAsc,
  SortDesc,
  Star,
  Clock,
  TrendingUp,
  Heart,
} from 'lucide-react';
import { AI_MODELS, USE_CASES, DIFFICULTY_LEVELS } from '@/lib/constants';

// Convert USE_CASES to categories format
const CATEGORIES = USE_CASES.map((uc) => ({
  value: uc.id,
  label: uc.name,
}));

// Convert DIFFICULTY_LEVELS to difficulties format
const DIFFICULTIES = DIFFICULTY_LEVELS.map((d) => ({
  value: d.id,
  label: d.name,
}));

// Convert AI_MODELS to models format
const AI_MODEL_OPTIONS = AI_MODELS.map((m) => ({
  value: m.id,
  label: m.name,
}));

interface Prompt {
  id: string;
  title: string;
  description: string | null;
  category: string;
  difficulty: string;
  ai_model: string;
  like_count: number;
  rating_avg: number;
  prompt_count: number;
  is_published: boolean;
  created_at: string;
  profiles: {
    username: string;
    avatar_url: string | null;
  } | null;
}

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState<Prompt[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Filters
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || 'all');
  const [aiModel, setAiModel] = useState(searchParams.get('model') || 'all');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [minRating, setMinRating] = useState('');
  const [publishedOnly, setPublishedOnly] = useState(true);

  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      search();
    }
  }, [debouncedQuery, category, difficulty, aiModel, sortBy, sortOrder, minRating, publishedOnly]);

  useEffect(() => {
    if (searchParams.get('q')) {
      search();
    }
  }, []);

  const search = async () => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    let queryBuilder = supabase
      .from('prompts')
      .select(`
        id,
        title,
        description,
        category,
        difficulty,
        ai_model,
        like_count,
        rating_avg,
        prompt_count,
        is_published,
        created_at,
        profiles (username, avatar_url)
      `);

    // Text search
    queryBuilder = queryBuilder.or(`title.ilike.%${debouncedQuery}%,description.ilike.%${debouncedQuery}%`);

    // Filters
    if (category !== 'all') {
      queryBuilder = queryBuilder.eq('category', category);
    }
    if (difficulty !== 'all') {
      queryBuilder = queryBuilder.eq('difficulty', difficulty);
    }
    if (aiModel !== 'all') {
      queryBuilder = queryBuilder.eq('ai_model', aiModel);
    }
    if (publishedOnly) {
      queryBuilder = queryBuilder.eq('is_published', true);
    }
    if (minRating) {
      queryBuilder = queryBuilder.gte('rating_avg', parseFloat(minRating));
    }

    // Sorting
    switch (sortBy) {
      case 'newest':
        queryBuilder = queryBuilder.order('created_at', { ascending: false });
        break;
      case 'popular':
        queryBuilder = queryBuilder.order('like_count', { ascending: sortOrder === 'asc' });
        break;
      case 'rating':
        queryBuilder = queryBuilder.order('rating_avg', { ascending: sortOrder === 'asc' });
        break;
      default:
        queryBuilder = queryBuilder.order('created_at', { ascending: false });
    }

    const { data } = await queryBuilder.limit(50);

    if (data) {
      setResults(data as unknown as Prompt[]);
    }

    setIsLoading(false);

    // Update URL params
    const params = new URLSearchParams();
    if (debouncedQuery) params.set('q', debouncedQuery);
    if (category !== 'all') params.set('category', category);
    if (difficulty !== 'all') params.set('difficulty', difficulty);
    if (aiModel !== 'all') params.set('model', aiModel);
    if (sortBy !== 'relevance') params.set('sort', sortBy);
    router.push(`/search?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    setCategory('all');
    setDifficulty('all');
    setAiModel('all');
    setSortBy('relevance');
    setMinRating('');
    setPublishedOnly(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      search();
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-5xl">
          {/* Search Header */}
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Search Prompts
            </h1>
            <p className="text-muted-foreground">
              Find the perfect prompt from our community library
            </p>
          </div>

          {/* Search Box */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search prompts by title, description, or keywords..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="pl-10"
                  />
                </div>
                <Button onClick={search} disabled={isLoading}>
                  {isLoading ? 'Searching...' : 'Search'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  {showFilters ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <SlidersHorizontal className="h-4 w-4" />
                  )}
                  <span className="ml-2 hidden sm:inline">Filters</span>
                </Button>
              </div>

              {/* Filters */}
              {showFilters && (
                <div className="mt-6 pt-6 border-t">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger>
                          <SelectValue placeholder="All categories" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          {CATEGORIES.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Difficulty</Label>
                      <Select value={difficulty} onValueChange={setDifficulty}>
                        <SelectTrigger>
                          <SelectValue placeholder="All difficulties" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Levels</SelectItem>
                          {DIFFICULTIES.map((diff) => (
                            <SelectItem key={diff.value} value={diff.value}>
                              {diff.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>AI Model</Label>
                      <Select value={aiModel} onValueChange={setAiModel}>
                        <SelectTrigger>
                          <SelectValue placeholder="All models" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Models</SelectItem>
                          {AI_MODEL_OPTIONS.map((model) => (
                            <SelectItem key={model.value} value={model.value}>
                              {model.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Sort By</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="relevance">Relevance</SelectItem>
                          <SelectItem value="newest">Newest</SelectItem>
                          <SelectItem value="popular">Most Popular</SelectItem>
                          <SelectItem value="rating">Highest Rated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Label htmlFor="min-rating" className="text-sm">
                          Min Rating
                        </Label>
                        <Input
                          id="min-rating"
                          type="number"
                          min="0"
                          max="5"
                          step="0.5"
                          value={minRating}
                          onChange={(e) => setMinRating(e.target.value)}
                          className="w-20"
                          placeholder="0-5"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          id="published"
                          checked={publishedOnly}
                          onCheckedChange={setPublishedOnly}
                        />
                        <Label htmlFor="published" className="text-sm">
                          Published Only
                        </Label>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      Clear Filters
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          {isLoading ? (
            <LoadingSkeleton count={6} />
          ) : hasSearched ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">
                  {results.length} result{results.length !== 1 ? 's' : ''} found
                  {debouncedQuery && ` for "${debouncedQuery}"`}
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  >
                    {sortOrder === 'desc' ? (
                      <SortDesc className="h-4 w-4" />
                    ) : (
                      <SortAsc className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.map((prompt) => (
                    <Link
                      key={prompt.id}
                      href={`/library/prompt/${prompt.id}`}
                      className="group"
                    >
                      <Card className="h-full overflow-hidden hover:shadow-md transition-shadow">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="capitalize">
                              {prompt.category}
                            </Badge>
                            <Badge variant="secondary" className="capitalize">
                              {prompt.difficulty}
                            </Badge>
                          </div>
                          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                            {prompt.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {prompt.description}
                          </p>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>@{prompt.profiles?.username || 'Unknown'}</span>
                            <div className="flex items-center gap-3">
                              {prompt.rating_avg > 0 && (
                                <span className="flex items-center gap-1">
                                  <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                                  {prompt.rating_avg.toFixed(1)}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Heart className="h-3 w-3" />
                                {prompt.like_count}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No results found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search terms or filters
                  </p>
                  <Button onClick={clearFilters}>Clear Filters</Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <div className="flex justify-center gap-8 mb-8">
                <button
                  onClick={() => {
                    setQuery('chatgpt');
                    search();
                  }}
                  className="px-4 py-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                >
                  ChatGPT
                </button>
                <button
                  onClick={() => {
                    setQuery('writing');
                    search();
                  }}
                  className="px-4 py-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                >
                  Writing
                </button>
                <button
                  onClick={() => {
                    setQuery('marketing');
                    search();
                  }}
                  className="px-4 py-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                >
                  Marketing
                </button>
              </div>
              <p className="text-sm text-muted-foreground">
                Popular searches: ChatGPT, Writing, Marketing, Code Review
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
