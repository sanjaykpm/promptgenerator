'use client';

import { useState, useMemo, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PromptCard } from '@/components/prompt-card';
import { LibraryFiltersPanel, type LibraryFilters } from '@/components/library-filters';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockPrompts, mockCategories } from '@/lib/mockData';
import { ArrowLeft, ChevronRight, Library } from 'lucide-react';
import type { Category } from '@/types';

const PAGE_SIZE = 12;

export default function CategoryPage() {
  const params = useParams();
  const categorySlug = params.category as string;
  const category = mockCategories[categorySlug as Category];

  const [filters, setFilters] = useState<LibraryFilters>({
    search: '',
    categories: [categorySlug] as Category[],
    models: [],
    difficulties: [],
    sort: 'popular',
  });
  const [page, setPage] = useState(1);

  // Filter prompts for this category
  const categoryPrompts = useMemo(() => {
    return mockPrompts.filter(p => p.category === categorySlug);
  }, [categorySlug]);

  const filteredPrompts = useMemo(() => {
    let filtered = [...categoryPrompts];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchLower) ||
        p.description?.toLowerCase().includes(searchLower) ||
        p.tags.some(t => t.toLowerCase().includes(searchLower))
      );
    }

    // Model filter
    if (filters.models.length > 0) {
      filtered = filtered.filter(p =>
        p.targetModels.some(m => filters.models.includes(m))
      );
    }

    // Difficulty filter
    if (filters.difficulties.length > 0) {
      filtered = filtered.filter(p => filters.difficulties.includes(p.difficulty));
    }

    // Sort
    switch (filters.sort) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'saved':
        filtered.sort((a, b) => b.savedCount - a.savedCount);
        break;
      case 'popular':
      default:
        filtered.sort((a, b) => b.savedCount + b.rating * 100 - (a.savedCount + a.rating * 100));
        break;
    }

    return filtered;
  }, [categoryPrompts, filters]);

  const paginatedPrompts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredPrompts.slice(start, start + PAGE_SIZE);
  }, [filteredPrompts, page]);

  const totalPages = Math.ceil(filteredPrompts.length / PAGE_SIZE);

  const handleFiltersChange = useCallback((newFilters: LibraryFilters) => {
    setFilters({ ...newFilters, categories: [categorySlug] as Category[] });
    setPage(1);
  }, [categorySlug]);

  if (!category) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Category not found</h1>
            <Button asChild>
              <Link href="/library">Back to Library</Link>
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
        <div className="container-xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/library" className="hover:text-foreground">Library</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{category.name}</span>
          </nav>

          {/* Page header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/library">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  All Prompts
                </Link>
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Library className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {category.name} Prompts
                </h1>
                <p className="text-muted-foreground mt-1">
                  {category.description}
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 mb-8">
            <Badge variant="secondary" className="text-sm">
              {categoryPrompts.length} prompts
            </Badge>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <LibraryFiltersPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              totalResults={filteredPrompts.length}
            />
          </div>

          {/* Results Grid */}
          {paginatedPrompts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedPrompts.map(prompt => (
                  <PromptCard key={prompt.id} prompt={prompt} showCategory={false} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {page} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-6">
                No prompts match your filters
              </p>
              <Button onClick={() => handleFiltersChange({
                search: '',
                categories: [categorySlug] as Category[],
                models: [],
                difficulties: [],
                sort: 'popular',
              })}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
