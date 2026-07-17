import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type definitions for our database schema
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          username: string;
          display_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          featured: boolean;
          follower_count: number;
          following_count: number;
          prompt_count: number;
          like_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          username: string;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          featured?: boolean;
          follower_count?: number;
          following_count?: number;
          prompt_count?: number;
          like_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          username?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          featured?: boolean;
          follower_count?: number;
          following_count?: number;
          prompt_count?: number;
          like_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      prompts: {
        Row: {
          id: string;
          user_id: string | null;
          title: string;
          slug: string;
          content: string;
          description: string | null;
          category: string;
          difficulty: string;
          target_models: string[];
          rating_avg: number;
          rating_count: number;
          save_count: number;
          favorite_count: number;
          like_count: number;
          view_count: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          title: string;
          slug?: string;
          content: string;
          description?: string | null;
          category: string;
          difficulty?: string;
          target_models?: string[];
          rating_avg?: number;
          rating_count?: number;
          save_count?: number;
          favorite_count?: number;
          like_count?: number;
          view_count?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          title?: string;
          slug?: string;
          content?: string;
          description?: string | null;
          category?: string;
          difficulty?: string;
          target_models?: string[];
          rating_avg?: number;
          rating_count?: number;
          save_count?: number;
          favorite_count?: number;
          like_count?: number;
          view_count?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      tags: {
        Row: {
          id: string;
          name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          created_at?: string;
        };
      };
      prompt_tags: {
        Row: {
          prompt_id: string;
          tag_id: string;
        };
        Insert: {
          prompt_id: string;
          tag_id: string;
        };
        Update: {
          prompt_id?: string;
          tag_id?: string;
        };
      };
      collections: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          is_public: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          name: string;
          description?: string | null;
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string | null;
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      collection_prompts: {
        Row: {
          collection_id: string;
          prompt_id: string;
          added_at: string;
        };
        Insert: {
          collection_id: string;
          prompt_id: string;
          added_at?: string;
        };
        Update: {
          collection_id?: string;
          prompt_id?: string;
          added_at?: string;
        };
      };
      saved_prompts: {
        Row: {
          id: string;
          user_id: string;
          prompt_id: string;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          prompt_id: string;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          prompt_id?: string;
          notes?: string | null;
          created_at?: string;
        };
      };
      favorites: {
        Row: {
          user_id: string;
          prompt_id: string;
          created_at: string;
        };
        Insert: {
          user_id?: string;
          prompt_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          prompt_id?: string;
          created_at?: string;
        };
      };
      comments: {
        Row: {
          id: string;
          prompt_id: string;
          user_id: string;
          content: string;
          parent_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          prompt_id: string;
          user_id?: string;
          content: string;
          parent_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          prompt_id?: string;
          user_id?: string;
          content?: string;
          parent_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      ratings: {
        Row: {
          user_id: string;
          prompt_id: string;
          rating: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id?: string;
          prompt_id: string;
          rating: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          prompt_id?: string;
          rating?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      prompt_likes: {
        Row: {
          user_id: string;
          prompt_id: string;
          created_at: string;
        };
        Insert: {
          user_id?: string;
          prompt_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          prompt_id?: string;
          created_at?: string;
        };
      };
      follows: {
        Row: {
          follower_id: string;
          following_id: string;
          created_at: string;
        };
        Insert: {
          follower_id?: string;
          following_id: string;
          created_at?: string;
        };
        Update: {
          follower_id?: string;
          following_id?: string;
          created_at?: string;
        };
      };
      badges: {
        Row: {
          id: string;
          name: string;
          display_name: string;
          description: string | null;
          icon: string;
          color: string;
          tier: string;
          requirement_type: string;
          requirement_value: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          display_name: string;
          description?: string | null;
          icon?: string;
          color?: string;
          tier?: string;
          requirement_type: string;
          requirement_value: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          display_name?: string;
          description?: string | null;
          icon?: string;
          color?: string;
          tier?: string;
          requirement_type?: string;
          requirement_value?: number;
          created_at?: string;
        };
      };
      user_badges: {
        Row: {
          id: string;
          user_id: string;
          badge_id: string;
          earned_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          badge_id?: string;
          earned_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          badge_id?: string;
          earned_at?: string;
        };
      };
      blog_posts: {
        Row: {
          id: string;
          author_id: string | null;
          title: string;
          slug: string;
          content: string;
          excerpt: string | null;
          featured_image: string | null;
          category: string;
          tags: string[];
          meta_title: string | null;
          meta_description: string | null;
          is_published: boolean;
          is_featured: boolean;
          view_count: number;
          reading_time: number;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_id?: string | null;
          title: string;
          slug: string;
          content: string;
          excerpt?: string | null;
          featured_image?: string | null;
          category?: string;
          tags?: string[];
          meta_title?: string | null;
          meta_description?: string | null;
          is_published?: boolean;
          is_featured?: boolean;
          view_count?: number;
          reading_time?: number;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          author_id?: string | null;
          title?: string;
          slug?: string;
          content?: string;
          excerpt?: string | null;
          featured_image?: string | null;
          category?: string;
          tags?: string[];
          meta_title?: string | null;
          meta_description?: string | null;
          is_published?: boolean;
          is_featured?: boolean;
          view_count?: number;
          reading_time?: number;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      reports: {
        Row: {
          id: string;
          reporter_id: string;
          reported_type: string;
          reported_id: string;
          reason: string;
          description: string | null;
          status: string;
          reviewed_by: string | null;
          reviewed_at: string | null;
          action_taken: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          reporter_id?: string;
          reported_type: string;
          reported_id: string;
          reason: string;
          description?: string | null;
          status?: string;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          action_taken?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          reporter_id?: string;
          reported_type?: string;
          reported_id?: string;
          reason?: string;
          description?: string | null;
          status?: string;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          action_taken?: string | null;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
