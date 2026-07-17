/*
# Blog System - Phase 6

1. Blog posts table
2. Blog categories
3. Blog tags
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid NOT NULL REFERENCES profiles(id) ON DELETE SET NULL,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL,
  excerpt text,
  featured_image text,
  category text NOT NULL DEFAULT 'tutorials',
  tags text[] DEFAULT '{}',
  meta_title text,
  meta_description text,
  is_published boolean DEFAULT false,
  is_featured boolean DEFAULT false,
  view_count integer DEFAULT 0,
  reading_time integer DEFAULT 5,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "blog_posts_select_published" ON blog_posts FOR SELECT
  TO anon, authenticated USING (is_published = true);

CREATE POLICY "blog_posts_select_own" ON blog_posts FOR SELECT
  TO authenticated USING (is_published = true OR auth.uid() = (SELECT user_id FROM profiles WHERE id = blog_posts.author_id));

CREATE POLICY "blog_posts_insert" ON blog_posts FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "blog_posts_update" ON blog_posts FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "blog_posts_delete" ON blog_posts FOR DELETE
  TO authenticated USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_featured ON blog_posts(is_featured);

-- Trigger for updated_at
DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON blog_posts;
CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
