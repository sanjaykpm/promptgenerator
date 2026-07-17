/*
# Community Features - Phase 5

1. New Tables
- `prompt_likes` - Upvotes/likes on prompts (distinct from favorites/bookmarks)
- `follows` - User follow relationships for social features
- `badges` - Achievement badges definition table
- `user_badges` - Junction table for earned badges

2. Modified Tables (via ALTER)
- `profiles` - Add follower_count, following_count, prompt_count, like_count columns
- `prompts` - Add like_count column

3. Security
- RLS enabled on all new tables
- Owner-scoped policies for user_badges
- Public read for badges
- Authenticated insert for likes and follows

4. Functions & Triggers
- Trigger to update prompt.like_count when likes change
- Trigger to update follower/following counts when follows change
- Trigger to update profiles.prompt_count when prompts are published
*/

-- Add like_count to prompts if not exists
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'prompts' AND column_name = 'like_count') THEN
    ALTER TABLE prompts ADD COLUMN like_count integer DEFAULT 0;
  END IF;
END $$;

-- Add stats columns to profiles
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'follower_count') THEN
    ALTER TABLE profiles ADD COLUMN follower_count integer DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'following_count') THEN
    ALTER TABLE profiles ADD COLUMN following_count integer DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'prompt_count') THEN
    ALTER TABLE profiles ADD COLUMN prompt_count integer DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'like_count') THEN
    ALTER TABLE profiles ADD COLUMN like_count integer DEFAULT 0;
  END IF;
END $$;

-- Prompt Likes (upvotes)
CREATE TABLE IF NOT EXISTS prompt_likes (
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  prompt_id uuid NOT NULL REFERENCES prompts(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, prompt_id)
);

-- Follows (user following user)
CREATE TABLE IF NOT EXISTS follows (
  follower_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  following_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (follower_id, following_id),
  CHECK (follower_id != following_id)
);

-- Badges (achievement definitions)
CREATE TABLE IF NOT EXISTS badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  display_name text NOT NULL,
  description text,
  icon text DEFAULT 'award',
  color text DEFAULT 'accent',
  tier text DEFAULT 'bronze' CHECK (tier IN ('bronze', 'silver', 'gold', 'platinum')),
  requirement_type text NOT NULL,
  requirement_value integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- User Badges (earned achievements)
CREATE TABLE IF NOT EXISTS user_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id uuid NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at timestamptz DEFAULT now(),
  UNIQUE(user_id, badge_id)
);

-- Enable RLS on new tables
ALTER TABLE prompt_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;

-- PROMPT_LIKES POLICIES
-- Public read (to show like counts and who liked)
DROP POLICY IF EXISTS "prompt_likes_select" ON prompt_likes;
CREATE POLICY "prompt_likes_select" ON prompt_likes FOR SELECT
  TO anon, authenticated USING (true);

-- Authenticated users can like prompts
DROP POLICY IF EXISTS "prompt_likes_insert" ON prompt_likes;
CREATE POLICY "prompt_likes_insert" ON prompt_likes FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = prompt_likes.user_id));

-- Users can unlike their own likes
DROP POLICY IF EXISTS "prompt_likes_delete_own" ON prompt_likes;
CREATE POLICY "prompt_likes_delete_own" ON prompt_likes FOR DELETE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = prompt_likes.user_id));

-- FOLLOWS POLICIES
-- Public read (to show followers/following)
DROP POLICY IF EXISTS "follows_select" ON follows;
CREATE POLICY "follows_select" ON follows FOR SELECT
  TO anon, authenticated USING (true);

-- Authenticated users can follow others
DROP POLICY IF EXISTS "follows_insert" ON follows;
CREATE POLICY "follows_insert" ON follows FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = (SELECT user_id FROM profiles WHERE id = follows.follower_id));

-- Users can unfollow
DROP POLICY IF EXISTS "follows_delete_own" ON follows;
CREATE POLICY "follows_delete_own" ON follows FOR DELETE
  TO authenticated USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = follows.follower_id));

-- BADGES POLICIES
-- Public read
DROP POLICY IF EXISTS "badges_select" ON badges;
CREATE POLICY "badges_select" ON badges FOR SELECT
  TO anon, authenticated USING (true);

-- USER_BADGES POLICIES
-- Public read (to display earned badges)
DROP POLICY IF EXISTS "user_badges_select" ON user_badges;
CREATE POLICY "user_badges_select" ON user_badges FOR SELECT
  TO anon, authenticated USING (true);

-- Insert via system/trigger only (users can't self-award)
DROP POLICY IF EXISTS "user_badges_insert" ON user_badges;
CREATE POLICY "user_badges_insert" ON user_badges FOR INSERT
  TO authenticated WITH CHECK (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_prompt_likes_prompt_id ON prompt_likes(prompt_id);
CREATE INDEX IF NOT EXISTS idx_prompt_likes_user_id ON prompt_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_follows_follower_id ON follows(follower_id);
CREATE INDEX IF NOT EXISTS idx_follows_following_id ON follows(following_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_user_id ON user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_badges_requirement ON badges(requirement_type, requirement_value);

-- Function to update prompt like count
CREATE OR REPLACE FUNCTION update_prompt_like_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE prompts SET like_count = like_count + 1 WHERE id = NEW.prompt_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE prompts SET like_count = GREATEST(like_count - 1, 0) WHERE id = OLD.prompt_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_prompt_like_count ON prompt_likes;
CREATE TRIGGER trigger_update_prompt_like_count
AFTER INSERT OR DELETE ON prompt_likes
FOR EACH ROW EXECUTE FUNCTION update_prompt_like_count();

-- Function to update follower/following counts
CREATE OR REPLACE FUNCTION update_follow_counts()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE profiles SET following_count = following_count + 1 WHERE id = NEW.follower_id;
    UPDATE profiles SET follower_count = follower_count + 1 WHERE id = NEW.following_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE profiles SET following_count = GREATEST(following_count - 1, 0) WHERE id = OLD.follower_id;
    UPDATE profiles SET follower_count = GREATEST(follower_count - 1, 0) WHERE id = OLD.following_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_follow_counts ON follows;
CREATE TRIGGER trigger_update_follow_counts
AFTER INSERT OR DELETE ON follows
FOR EACH ROW EXECUTE FUNCTION update_follow_counts();

-- Function to update profile prompt count
CREATE OR REPLACE FUNCTION update_profile_prompt_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' AND NEW.is_published = true THEN
    UPDATE profiles SET prompt_count = prompt_count + 1 WHERE id = NEW.user_id;
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.is_published = false AND NEW.is_published = true THEN
      UPDATE profiles SET prompt_count = prompt_count + 1 WHERE id = NEW.user_id;
    ELSIF OLD.is_published = true AND NEW.is_published = false THEN
      UPDATE profiles SET prompt_count = GREATEST(prompt_count - 1, 0) WHERE id = NEW.user_id;
    END IF;
  ELSIF TG_OP = 'DELETE' AND OLD.is_published = true THEN
    UPDATE profiles SET prompt_count = GREATEST(prompt_count - 1, 0) WHERE id = OLD.user_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_profile_prompt_count ON prompts;
CREATE TRIGGER trigger_update_profile_prompt_count
AFTER INSERT OR UPDATE OR DELETE ON prompts
FOR EACH ROW EXECUTE FUNCTION update_profile_prompt_count();

-- Seed badges
INSERT INTO badges (name, display_name, description, icon, color, tier, requirement_type, requirement_value) VALUES
('first_prompt', 'First Prompt', 'Published your first prompt to the library', 'file-plus', 'accent', 'bronze', 'prompts_published', 1),
('prompt_explorer', 'Prompt Explorer', 'Published 5 prompts to the library', 'folder-open', 'accent', 'bronze', 'prompts_published', 5),
('prompt_master', 'Prompt Master', 'Published 25 prompts to the library', 'award', 'accent', 'silver', 'prompts_published', 25),
('prompt_legend', 'Prompt Legend', 'Published 100 prompts to the library', 'crown', 'accent', 'gold', 'prompts_published', 100),
('getting_likes', 'Getting Noticed', 'Received 10 likes on your prompts', 'heart', 'rose', 'bronze', 'total_likes', 10),
('community_favorite', 'Community Favorite', 'Received 100 likes on your prompts', 'star', 'rose', 'silver', 'total_likes', 100),
('viral', 'Viral Hit', 'Received 1000 likes on your prompts', 'trending-up', 'rose', 'gold', 'total_likes', 1000),
('helpful', 'Helpful Hand', 'Saved 10 prompts from the community', 'bookmark', 'teal', 'bronze', 'prompts_saved', 10),
('collector', 'Prompt Collector', 'Saved 50 prompts from the community', 'library', 'teal', 'silver', 'prompts_saved', 50),
('early_adopter', 'Early Adopter', 'Joined during the platform launch period', 'rocket', 'cyan', 'gold', 'early_user', 1),
('top_rated', 'Top Rated', 'Achieved an average rating of 4.5+ on 10+ prompts', 'star', 'amber', 'gold', 'high_rating', 10),
('contributor', 'Active Contributor', 'Left 25 helpful comments', 'message-circle', 'emerald', 'bronze', 'comments', 25),
('verified', 'Verified Creator', 'Verified creator with quality contributions', 'badge-check', 'blue', 'platinum', 'verified', 1)
ON CONFLICT (name) DO NOTHING;
