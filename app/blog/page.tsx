'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { Calendar, Clock, ArrowRight, Loader2, Tag } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image: string | null;
  category: string;
  tags: string[];
  reading_time: number;
  view_count: number;
  published_at: string;
  profiles: {
    username: string;
    display_name: string | null;
    avatar_url: string | null;
  } | null;
}

const categories = [
  { value: 'all', label: 'All Posts' },
  { value: 'tutorials', label: 'Tutorials' },
  { value: 'guides', label: 'Guides' },
  { value: 'news', label: 'News' },
  { value: 'tips', label: 'Tips & Tricks' },
  { value: 'case-studies', label: 'Case Studies' },
];

const categoryColors: Record<string, string> = {
  tutorials: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  guides: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  news: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  tips: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'case-studies': 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
};

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, [selectedCategory]);

  const loadPosts = async () => {
    setIsLoading(true);

    let query = supabase
      .from('blog_posts')
      .select(`
        id,
        title,
        slug,
        excerpt,
        featured_image,
        category,
        tags,
        reading_time,
        view_count,
        published_at,
        profiles (
          username,
          display_name,
          avatar_url
        )
      `)
      .eq('is_published', true)
      .order('published_at', { ascending: false });

    if (selectedCategory !== 'all') {
      query = query.eq('category', selectedCategory);
    }

    const { data } = await query.limit(20);

    if (data) {
      setPosts(data as unknown as BlogPost[]);
    }

    setIsLoading(false);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const featuredPost = posts.find((p) => p.featured_image) || posts[0];
  const regularPosts = posts.filter((p) => p.id !== featuredPost?.id);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-5xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Blog
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Learn prompt engineering, AI tips, and best practices from our community
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {featuredPost && (
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="block mb-8"
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="md:flex">
                      <div className="md:w-1/2 h-48 md:h-auto relative overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5">
                        {featuredPost.featured_image ? (
                          <img
                            src={featuredPost.featured_image}
                            alt={featuredPost.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-4xl">PromptGenerator</span>
                          </div>
                        )}
                      </div>
                      <CardContent className="md:w-1/2 p-6 md:p-8">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className={categoryColors[featuredPost.category] || 'bg-muted'}>
                            {featuredPost.category}
                          </Badge>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-accent transition-colors">
                          {featuredPost.title}
                        </h2>
                        <p className="text-muted-foreground mb-4 line-clamp-3">
                          {featuredPost.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center gap-4">
                            <span>{featuredPost.profiles?.display_name || featuredPost.profiles?.username || 'Admin'}</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {formatDate(featuredPost.published_at)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {featuredPost.reading_time} min read
                            </span>
                          </div>
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
              )}

              {/* Posts Grid */}
              {regularPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      className="group"
                    >
                      <Card className="h-full overflow-hidden hover:shadow-md transition-shadow">
                        <div className="h-40 relative overflow-hidden bg-gradient-to-br from-accent/10 to-muted">
                          {post.featured_image ? (
                            <img
                              src={post.featured_image}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-2xl text-muted-foreground">
                              {post.category}
                            </div>
                          )}
                        </div>
                        <CardContent className="p-5">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {post.category}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {post.reading_time} min
                            </span>
                          </div>
                          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>{post.profiles?.display_name || post.profiles?.username || 'Admin'}</span>
                            <span>{formatDate(post.published_at)}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}

              {/* Empty State */}
              {posts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    No posts found in this category.
                  </p>
                  <Button onClick={() => setSelectedCategory('all')}>
                    View All Posts
                  </Button>
                </div>
              )}

              {/* Newsletter CTA */}
              <div className="mt-16">
                <Card className="bg-gradient-to-br from-accent/10 to-muted">
                  <CardContent className="py-12 text-center">
                    <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      Get the latest prompt engineering tips, tutorials, and AI news delivered to your inbox.
                    </p>
                    <div className="flex max-w-md mx-auto gap-2">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-4 py-2 rounded-md border bg-background"
                        disabled
                      />
                      <Button disabled>Subscribe</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
