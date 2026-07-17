'use client';

import { Button } from '@/components/ui/button';
import { Home, Search, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center section-xl text-center">
      {/* 404 illustration */}
      <div className="mb-8">
        <div className="inline-flex items-center justify-center rounded-full bg-muted p-6">
          <div className="font-display text-7xl font-bold text-muted-foreground">
            404
          </div>
        </div>
      </div>

      {/* Content */}
      <h1 className="font-display text-3xl font-bold tracking-tight mb-4">
        Page not found
      </h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or deleted.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button asChild>
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Go Home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/library">
            <Search className="mr-2 h-4 w-4" />
            Browse Prompts
          </Link>
        </Button>
      </div>

      {/* Back link */}
      <div className="mt-8">
        <button
          onClick={() => window.history.back()}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center"
        >
          <ArrowLeft className="mr-1 h-3 w-3" />
          Go back to previous page
        </button>
      </div>
    </div>
  );
}
