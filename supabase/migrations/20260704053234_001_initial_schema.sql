/*
# Initial Schema for PromptGenerator

1. New Tables
- `profiles` - User profiles linked to auth.users, stores username, avatar, bio
- `prompts` - Core prompt storage with title, content, category, difficulty
- `tags` - Unique tags for prompts
- `prompt_tags` - Junction table for prompts and tags (many-to-many)
- `collections` - User-created collections to organize prompts
- `collection_prompts` - Junction table for collections and prompts
- `saved_prompts` - Users' saved prompts (for later use)
- `favorites` - Users' favorited prompts (quick bookmark)
- `comments` - Comments on prompts
- `ratings` - User ratings on prompts (1-5 stars)

2. Security
- RLS enabled on ALL tables
- Owner-scoped policies for user-specific data (profiles, collections, saved, favorites)
- Authenticated read policies for community data (prompts, comments, ratings)
- Anon read access for public prompts (library browsing)
- Default user_id columns to auth.uid() for owner tables

3. Relationships
- profiles.user_id -> auth.users (CASCADE)
- prompts.user_id -> profiles (CASCADE)
- All junction tables have proper foreign keys
- Comments and ratings link to prompts and users
*/

-- Enable UUID extension if not exists
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  username text UNIQUE NOT NULL,
  display_name text,
  avatar_url text,
  bio text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Categories enum type (defined as a check constraint or use text)
-- We'll use text for flexibility

-- Prompts table
CREATE TABLE IF NOT EXISTS prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL,
  description text,
  category text NOT NULL,
  difficulty text NOT NULL DEFAULT 'intermediate',
  target_models text[] DEFAULT '{}',
  rating_avg numeric(3,2) DEFAULT 0,
  rating_count integer DEFAULT 0,
  save_count integer DEFAULT 0,
  favorite_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Tags table
CREATE TABLE IF NOT EXISTS tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Prompt-Tags junction table
CREATE TABLE IF NOT EXISTS prompt_tags (
  prompt_id uuid REFERENCES prompts(id) ON DELETE CASCADE,
  tag_id uuid REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (prompt_id, tag_id)
);

-- Collections table (user-created folders)
CREATE TABLE IF NOT EXISTS collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  is_public boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Collection-Prompts junction table
CREATE TABLE IF NOT EXISTS collection_prompts (
  collection_id uuid REFERENCES collections(id) ON DELETE CASCADE,
  prompt_id uuid REFERENCES prompts(id) ON DELETE CASCADE,
  added_at timestamptz DEFAULT now(),
  PRIMARY KEY (collection_id, prompt_id)
);

-- Saved prompts (user's saved for later)
CREATE TABLE IF NOT EXISTS saved_prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  prompt_id uuid REFERENCES prompts(id) ON DELETE CASCADE,
  notes text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, prompt_id)
);

-- Favorites (quick bookmark)
CREATE TABLE IF NOT EXISTS favorites (
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  prompt_id uuid REFERENCES prompts(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, prompt_id)
);

-- Comments
CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  prompt_id uuid NOT NULL REFERENCES prompts(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  content text NOT NULL,
  parent_id uuid REFERENCES comments(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Ratings
CREATE TABLE IF NOT EXISTS ratings (
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  prompt_id uuid NOT NULL REFERENCES prompts(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, prompt_id)
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompt_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
-- Users can read all profiles (public)
DROP POLICY IF EXISTS "profiles_select_public" ON profiles;
CREATE POLICY "profiles_select_public" ON profiles FOR SELECT
  TO anon, authenticated USING (true);

-- Users can insert their own profile
DROP POLICY IF EXISTS "profiles_insert_own" ON profiles;
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- Users can update their own profile
DROP POLICY IF EXISTS "profiles_update_own" ON profiles;
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- PROMPTS POLICIES
-- Anyone can read published prompts
DROP POLICY IF EXISTS "prompts_select_published" ON prompts;
CREATE POLICY "prompts_select_published" ON prompts FOR SELECT
  TO anon, authenticated USING (is_published = true OR user_id IS NULL);

-- Authenticated users can view all prompts (including their own drafts)
DROP POLICY IF EXISTS "prompts_select_own" ON prompts;
CREATE POLICY "prompts_select_own" ON prompts FOR SELECT
  TO authenticated USING (is_published = true OR auth.uid() = (SELECT user_id FROM profiles WHERE id = prompts.user_id));

-- Authenticated users can insert prompts
DROP POLICY IF EXISTS "prompts_insert" ON prompts;
CREATE POLICY "prompts_insert" ON prompts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = prompts.user_id) OR prompts.user_id IS NULL);

-- Users can update their own prompts
DROP POLICY IF EXISTS "prompts_update_own" ON prompts;
CREATE POLICY "prompts_update_own" ON prompts FOR UPDATE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = prompts.user_id)) WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = prompts.user_id));

-- Users can delete their own prompts
DROP POLICY IF EXISTS "prompts_delete_own" ON prompts;
CREATE POLICY "prompts_delete_own" ON prompts FOR DELETE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = prompts.user_id));

-- TAGS POLICIES (read-only for most)
DROP POLICY IF EXISTS "tags_select" ON tags;
CREATE POLICY "tags_select" ON tags FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "tags_insert" ON tags;
CREATE POLICY "tags_insert" ON tags FOR INSERT
  TO authenticated WITH CHECK (true);

-- PROMPT_TAGS POLICIES
DROP POLICY IF EXISTS "prompt_tags_select" ON prompt_tags;
CREATE POLICY "prompt_tags_select" ON prompt_tags FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "prompt_tags_insert" ON prompt_tags;
CREATE POLICY "prompt_tags_insert" ON prompt_tags FOR INSERT
  TO authenticated WITH CHECK (true);

-- COLLECTIONS POLICIES
-- Users can read public collections and their own
DROP POLICY IF EXISTS "collections_select" ON collections;
CREATE POLICY "collections_select" ON collections FOR SELECT
  TO authenticated USING (is_public = true OR auth.uid() = (SELECT user_id FROM profiles WHERE id = collections.user_id));

-- Users can insert their own collections
DROP POLICY IF EXISTS "collections_insert" ON collections;
CREATE POLICY "collections_insert" ON collections FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = collections.user_id));

-- Users can update their own collections
DROP POLICY IF EXISTS "collections_update" ON collections;
CREATE POLICY "collections_update" ON collections FOR UPDATE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = collections.user_id)) WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = collections.user_id));

-- Users can delete their own collections
DROP POLICY IF EXISTS "collections_delete" ON collections;
CREATE POLICY "collections_delete" ON collections FOR DELETE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = collections.user_id));

-- COLLECTION_PROMPTS POLICIES
DROP POLICY IF EXISTS "collection_prompts_select" ON collection_prompts;
CREATE POLICY "collection_prompts_select" ON collection_prompts FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "collection_prompts_insert" ON collection_prompts;
CREATE POLICY "collection_prompts_insert" ON collection_prompts FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "collection_prompts_delete" ON collection_prompts;
CREATE POLICY "collection_prompts_delete" ON collection_prompts FOR DELETE
  TO authenticated USING (true);

-- SAVED_PROMPTS POLICIES
DROP POLICY IF EXISTS "saved_prompts_select_own" ON saved_prompts;
CREATE POLICY "saved_prompts_select_own" ON saved_prompts FOR SELECT
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = saved_prompts.user_id));

DROP POLICY IF EXISTS "saved_prompts_insert_own" ON saved_prompts;
CREATE POLICY "saved_prompts_insert_own" ON saved_prompts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = saved_prompts.user_id));

DROP POLICY IF EXISTS "saved_prompts_delete_own" ON saved_prompts;
CREATE POLICY "saved_prompts_delete_own" ON saved_prompts FOR DELETE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = saved_prompts.user_id));

-- FAVORITES POLICIES
DROP POLICY IF EXISTS "favorites_select_own" ON favorites;
CREATE POLICY "favorites_select_own" ON favorites FOR SELECT
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = favorites.user_id));

DROP POLICY IF EXISTS "favorites_insert_own" ON favorites;
CREATE POLICY "favorites_insert_own" ON favorites FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = favorites.user_id));

DROP POLICY IF EXISTS "favorites_delete_own" ON favorites;
CREATE POLICY "favorites_delete_own" ON favorites FOR DELETE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = favorites.user_id));

-- COMMENTS POLICIES
-- Anyone can read comments
DROP POLICY IF EXISTS "comments_select" ON comments;
CREATE POLICY "comments_select" ON comments FOR SELECT
  TO anon, authenticated USING (true);

-- Authenticated users can insert comments
DROP POLICY IF EXISTS "comments_insert" ON comments;
CREATE POLICY "comments_insert" ON comments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = comments.user_id));

-- Users can update their own comments
DROP POLICY IF EXISTS "comments_update_own" ON comments;
CREATE POLICY "comments_update_own" ON comments FOR UPDATE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = comments.user_id)) WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = comments.user_id));

-- Users can delete their own comments
DROP POLICY IF EXISTS "comments_delete_own" ON comments;
CREATE POLICY "comments_delete_own" ON comments FOR DELETE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = comments.user_id));

-- RATINGS POLICIES
-- Anyone can read ratings
DROP POLICY IF EXISTS "ratings_select" ON ratings;
CREATE POLICY "ratings_select" ON ratings FOR SELECT
  TO anon, authenticated USING (true);

-- Authenticated users can insert/update their own ratings (upsert)
DROP POLICY IF EXISTS "ratings_insert" ON ratings;
CREATE POLICY "ratings_insert" ON ratings FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = ratings.user_id));

DROP POLICY IF EXISTS "ratings_update" ON ratings;
CREATE POLICY "ratings_update" ON ratings FOR UPDATE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = ratings.user_id)) WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = ratings.user_id));

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_prompts_category ON prompts(category);
CREATE INDEX IF NOT EXISTS idx_prompts_user_id ON prompts(user_id);
CREATE INDEX IF NOT EXISTS idx_prompts_published ON prompts(is_published);
CREATE INDEX IF NOT EXISTS idx_prompts_created_at ON prompts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_prompts_rating_avg ON prompts(rating_avg DESC);
CREATE INDEX IF NOT EXISTS idx_prompts_save_count ON prompts(save_count DESC);
CREATE INDEX IF NOT EXISTS idx_tags_name ON tags(name);
CREATE INDEX IF NOT EXISTS idx_comments_prompt_id ON comments(prompt_id);
CREATE INDEX IF NOT EXISTS idx_collections_user_id ON collections(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_prompts_user_id ON saved_prompts(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username);

-- Function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS update_prompts_updated_at ON prompts;
CREATE TRIGGER update_prompts_updated_at BEFORE UPDATE ON prompts FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS update_collections_updated_at ON collections;
CREATE TRIGGER update_collections_updated_at BEFORE UPDATE ON collections FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS update_comments_updated_at ON comments;
CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS update_ratings_updated_at ON ratings;
CREATE TRIGGER update_ratings_updated_at BEFORE UPDATE ON ratings FOR EACH ROW EXECUTE FUNCTION update_updated_at();
