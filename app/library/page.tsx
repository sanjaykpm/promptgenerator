'use client';

import { useState, useMemo, useCallback } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PromptCard } from '@/components/prompt-card';
import { LibraryFiltersPanel, type LibraryFilters } from '@/components/library-filters';
import { Button } from '@/components/ui/button';
import { mockPrompts, mockCategories } from '@/lib/mockData';
import { Library, Search, Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { Category, Difficulty } from '@/types';

const PAGE_SIZE = 12;

function filterAndSortPrompts(
  prompts: typeof mockPrompts,
  filters: LibraryFilters
) {
  let filtered = [...prompts];

  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(searchLower) ||
      p.description?.toLowerCase().includes(searchLower) ||
      p.tags.some(t => t.toLowerCase().includes(searchLower)) ||
      p.category.toLowerCase().includes(searchLower)
    );
  }

  // Category filter
  if (filters.categories.length > 0) {
    filtered = filtered.filter(p => filters.categories.includes(p.category));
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
}

export default function LibraryPage() {
  const [filters, setFilters] = useState<LibraryFilters>({
    search: '',
    categories: [],
    models: [],
    difficulties: [],
    sort: 'popular',
  });
  const [page, setPage] = useState(1);

  const filteredPrompts = useMemo(
    () => filterAndSortPrompts(mockPrompts, filters),
    [filters]
  );

  const paginatedPrompts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredPrompts.slice(start, start + PAGE_SIZE);
  }, [filteredPrompts, page]);

  const totalPages = Math.ceil(filteredPrompts.length / PAGE_SIZE);

  const handleFiltersChange = useCallback((newFilters: LibraryFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page on filter change
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl">
          {/* Page header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-accent/10 text-accent mb-4">
              <Library className="h-8 w-8" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Prompt Library
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
              Browse {mockPrompts.length}+ prompts for every AI model and use case. Copy, save, and make them your own.
            </p>
          </div>

          {/* Category Quick Links */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {Object.entries(mockCategories).slice(0, 8).map(([key, cat]) => (
              <Link
                key={key}
                href={`/library/${key}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-colors text-sm font-medium"
              >
                {cat.name}
              </Link>
            ))}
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
                  <PromptCard key={prompt.id} prompt={prompt} />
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
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum: number;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (page <= 3) {
                        pageNum = i + 1;
                      } else if (page >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = page - 2 + i;
                      }
                      return (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? 'default' : 'outline'}
                          size="icon"
                          onClick={() => setPage(pageNum)}
                          className="h-9 w-9"
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>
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
            /* Empty state */
            <div className="text-center py-16">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No prompts found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search terms
              </p>
              <Button onClick={() => handleFiltersChange({
                search: '',
                categories: [],
                models: [],
                difficulties: [],
                sort: 'popular',
              })}>
                Clear all filters
              </Button>
            </div>
          )}

          {/* CTA for creating prompts */}
          <div className="mt-12 text-center p-8 rounded-xl bg-muted/50 border">
            <Sparkles className="h-8 w-8 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Can't find what you need?</h3>
            <p className="text-muted-foreground mb-4">
              Generate a custom prompt for your specific use case
            </p>
            <Button asChild>
              <Link href="/generator">
                Generate a Prompt
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
