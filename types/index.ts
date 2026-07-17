// Core prompt types
export interface Prompt {
  id: string;
  title: string;
  content: string;
  description?: string;
  category: Category;
  tags: string[];
  targetModels: AIModel[];
  difficulty: Difficulty;
  authorId: string;
  author?: User;
  rating: number;
  savedCount: number;
  likeCount?: number;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export type Category =
  | 'programming'
  | 'marketing'
  | 'seo'
  | 'writing'
  | 'business'
  | 'education'
  | 'research'
  | 'ai-agents'
  | 'image-prompts'
  | 'video-prompts'
  | 'resume'
  | 'interview';

export type AIModel =
  | 'chatgpt'
  | 'claude'
  | 'gemini'
  | 'grok'
  | 'perplexity'
  | 'cursor'
  | 'copilot'
  | 'deepseek'
  | 'qwen'
  | 'llama'
  | 'mistral'
  | 'dalle'
  | 'midjourney'
  | 'stable-diffusion'
  | 'other';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

// User types
export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  followerCount?: number;
  followingCount?: number;
  promptCount?: number;
  createdAt: Date;
}

// Badge types
export interface Badge {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  icon: string;
  color: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  requirementType: string;
  requirementValue: number;
}

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  badge?: Badge;
  earnedAt: string | Date;
}

// Follow types
export interface Follow {
  followerId: string;
  followingId: string;
  createdAt: string | Date;
}

// Generation types
export interface GenerationInput {
  targetModel: AIModel;
  useCase: UseCase;
  context?: string;
  additionalInstructions?: string;
}

export type UseCase =
  | 'coding'
  | 'marketing'
  | 'writing'
  | 'seo'
  | 'business'
  | 'education'
  | 'research'
  | 'resume'
  | 'interview'
  | 'creative'
  | 'analysis'
  | 'summarization';

export interface GenerationOutput {
  prompt: string;
  score: PromptScore;
  suggestions: string[];
}

export interface PromptScore {
  overall: number;
  clarity: number;
  specificity: number;
  context: number;
  actionability: number;
}

// Optimization types
export interface OptimizationInput {
  originalPrompt: string;
  targetModel?: AIModel;
}

export interface OptimizationOutput {
  optimizedPrompt: string;
  improvements: Improvement[];
  beforeAfter: {
    before: string;
    after: string;
  };
}

export interface Improvement {
  type: ImprovementType;
  description: string;
  applied: boolean;
}

export type ImprovementType =
  | 'specificity'
  | 'context'
  | 'output-format'
  | 'constraints'
  | 'examples'
  | 'role-definition';

// Collection types
export interface Collection {
  id: string;
  name: string;
  description?: string;
  userId: string;
  promptIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Comment types
export interface Comment {
  id: string;
  content: string;
  promptId: string;
  authorId: string;
  author?: User;
  createdAt: Date;
  updatedAt: Date;
}

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
