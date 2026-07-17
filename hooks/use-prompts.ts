import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Prompt } from '@/types';

export interface PromptFilters {
  search: string;
  categories: string[];
  models: string[];
  difficulties: string[];
  sort: string;
}

export function usePrompts(filters: PromptFilters, pageSize: number = 12) {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchPrompts = useCallback(async () => {
    setIsLoading(true);

    let query = supabase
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
        created_at,
        prompt_tags (
          tags (name)
        )
      `, { count: 'exact' })
      .eq('is_published', true);

    // Apply category filter
    if (filters.categories.length > 0) {
      query = query.in('category', filters.categories);
    }

    // Apply difficulty filter
    if (filters.difficulties.length > 0) {
      query = query.in('difficulty', filters.difficulties);
    }

    // Apply model filter (contains check on array)
    if (filters.models.length > 0) {
      query = query.contains('target_models', filters.models);
    }

    // Apply search filter
    if (filters.search) {
      query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }

    // Apply sort
    switch (filters.sort) {
      case 'newest':
        query = query.order('created_at', { ascending: false });
        break;
      case 'rating':
        query = query.order('rating_avg', { ascending: false });
        break;
      case 'saved':
        query = query.order('save_count', { ascending: false });
        break;
      case 'popular':
      default:
        query = query.order('save_count', { ascending: false });
        break;
    }

    // Apply pagination
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) {
      console.error('Error fetching prompts:', error);
      setIsLoading(false);
      return;
    }

    // Transform data to include tags array
    const transformedPrompts: Prompt[] = (data || []).map((p: any) => ({
      id: p.id,
      title: p.title,
      content: p.content,
      description: p.description || undefined,
      category: p.category as Prompt['category'],
      tags: p.prompt_tags?.map((pt: any) => pt.tags.name) || [],
      targetModels: p.target_models as Prompt['targetModels'],
      difficulty: p.difficulty as Prompt['difficulty'],
      authorId: '',
      rating: p.rating_avg || 0,
      savedCount: p.save_count,
      likeCount: p.like_count || 0,
      createdAt: p.created_at,
      updatedAt: p.created_at,
    }));

    setPrompts(transformedPrompts);
    setTotalCount(count || 0);
    setIsLoading(false);
  }, [filters, page, pageSize]);

  useEffect(() => {
    fetchPrompts();
  }, [fetchPrompts]);

  const resetPage = useCallback(() => {
    setPage(1);
  }, []);

  return {
    prompts,
    totalCount,
    isLoading,
    page,
    setPage,
    resetPage,
    totalPages: Math.ceil(totalCount / pageSize),
    refetch: fetchPrompts,
  };
}
