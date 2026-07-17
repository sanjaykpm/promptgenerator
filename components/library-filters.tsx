'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { X, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { mockCategories, filterOptions } from '@/lib/mockData';
import type { Category, Difficulty } from '@/types';

export interface LibraryFilters {
  search: string;
  categories: Category[];
  models: string[];
  difficulties: Difficulty[];
  sort: string;
}

interface LibraryFiltersProps {
  filters: LibraryFilters;
  onFiltersChange: (filters: LibraryFilters) => void;
  totalResults: number;
}

export function LibraryFiltersPanel({ filters, onFiltersChange, totalResults }: LibraryFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilter = <K extends keyof LibraryFilters>(key: K, value: LibraryFilters[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleArrayFilter = <K extends 'categories' | 'models' | 'difficulties'>(
    key: K,
    value: string
  ) => {
    const current = filters[key] as string[];
    const updated = current.includes(value as never)
      ? current.filter(v => v !== value)
      : [...current, value];
    updateFilter(key, updated as LibraryFilters[K]);
  };

  const clearAllFilters = () => {
    onFiltersChange({
      search: '',
      categories: [],
      models: [],
      difficulties: [],
      sort: 'popular',
    });
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.models.length > 0 ||
    filters.difficulties.length > 0 ||
    filters.search.length > 0;

  return (
    <div className="space-y-4">
      {/* Search and Sort Row */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search prompts..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full"
          />
        </div>
        <div className="flex gap-2">
          <Select value={filters.sort} onValueChange={(v) => updateFilter('sort', v)}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.sortOptions.map(option => (
                <SelectItem key={option.id} value={option.id}>
                  {option.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filter Tags */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Filters:</span>
          {filters.search && (
            <Badge variant="secondary" className="gap-1">
              Search: {filters.search}
              <button onClick={() => updateFilter('search', '')}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.categories.map(cat => (
            <Badge key={cat} variant="secondary" className="gap-1">
              {mockCategories[cat]?.name || cat}
              <button onClick={() => toggleArrayFilter('categories', cat)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {filters.models.map(model => (
            <Badge key={model} variant="secondary" className="gap-1">
              {model}
              <button onClick={() => toggleArrayFilter('models', model)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {filters.difficulties.map(diff => (
            <Badge key={diff} variant="secondary" className="gap-1">
              {diff}
              <button onClick={() => toggleArrayFilter('difficulties', diff)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            Clear all
          </Button>
        </div>
      )}

      {/* Results count and expand toggle */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {totalResults.toLocaleString()} prompt{totalResults !== 1 ? 's' : ''} found
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="lg:hidden"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {isExpanded ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
        </Button>
      </div>

      {/* Expandable Filters on Mobile, Always Visible on Desktop */}
      <div className={`${isExpanded ? 'block' : 'hidden'} lg:block`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4 rounded-lg border bg-muted/30">
          {/* Categories */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Category</Label>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {filterOptions.categories.map(cat => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={filters.categories.includes(cat)}
                    onCheckedChange={() => toggleArrayFilter('categories', cat)}
                  />
                  <span className="text-sm">{mockCategories[cat]?.name || cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* AI Models */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">AI Model</Label>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {filterOptions.models.map((model: { id: string; name: string }) => (
                <label key={model.id} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={filters.models.includes(model.id)}
                    onCheckedChange={() => toggleArrayFilter('models', model.id)}
                  />
                  <span className="text-sm">{model.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Difficulty</Label>
            <div className="space-y-2">
              {filterOptions.difficulties.map(diff => (
                <label key={diff} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={filters.difficulties.includes(diff)}
                    onCheckedChange={() => toggleArrayFilter('difficulties', diff)}
                  />
                  <span className="text-sm capitalize">{diff}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Tags/Quick Filters */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Popular Tags</Label>
            <div className="flex flex-wrap gap-2">
              {['react', 'python', 'email', 'seo', 'api', 'startup'].map(tag => (
                <Badge
                  key={tag}
                  variant={filters.search.toLowerCase().includes(tag) ? 'default' : 'outline'}
                  className="cursor-pointer text-xs"
                  onClick={() => {
                    updateFilter('search', filters.search.toLowerCase().includes(tag) ? '' : tag);
                  }}
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
