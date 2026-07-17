# PromptGenerator Setup Guide

## Environment Variables

All required environment variables are pre-configured in the project:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Anonymous key for client-side operations

## Database Setup

The database schema is already applied via migrations. The following tables are created:

- `profiles` - User profiles linked to auth.users
- `prompts` - Core prompt storage
- `tags` - Tag management
- `prompt_tags` - Many-to-many prompt/tag relationships
- `collections` - User collections for organizing prompts
- `collection_prompts` - Prompts in collections
- `saved_prompts` - User's saved prompts
- `favorites` - User's favorited prompts
- `comments` - Comments on prompts
- `ratings` - User ratings (1-5 stars)

## Authentication

Email/password authentication is configured with Supabase Auth:

1. Sign up at `/sign-up` with email, password, and username
2. Sign in at `/sign-in`
3. Auth state is managed via `useAuth` hook

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Database Migrations

Migrations are applied via the Supabase MCP tool:

- `001_initial_schema` - Creates all tables, indexes, and RLS policies
- `002_seed_prompts` - Seeds initial prompts for the library

## Row Level Security (RLS)

All tables have RLS enabled with appropriate policies:

- **Profiles**: Public read, owner write
- **Prompts**: Public read for published prompts, owner full access to own prompts
- **Collections**: Owner scoped with public read option
- **Saved/Favorites**: Owner scoped only
- **Comments/Ratings**: Public read, authenticated write

## Features

### Phase 1-3 (Complete)
- Design system with dark/light mode
- Responsive navigation and footer
- Prompt generator with template engine
- Prompt optimizer with analysis
- Browsable prompt library with filters
- Category pages and single prompt views

### Phase 4 (Current)
- Supabase database with full schema
- Email/password authentication
- User profiles and public profiles
- User dashboard with saved prompts
- Collections for organizing prompts

### Phase 5-8 (Upcoming)
- Community features (publishing, comments, ratings)
- Monetization with Stripe
- SEO layer and landing pages
- Admin panel and launch hardening
