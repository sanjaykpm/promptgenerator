import type { Prompt, Category, AIModel, Difficulty } from '@/types';
import { AI_MODELS } from './constants';

// Helper to generate dates
const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);

export const mockPrompts: Prompt[] = [
  // Programming Prompts (15)
  {
    id: 'prompt-001',
    title: 'Debug React Component Performance',
    content: `You are a senior React performance expert. I have a React component that re-renders excessively and causes UI lag.

Context:
- Component displays a list of 500+ items with complex calculations
- Using React 18 with concurrent features
- State management via Zustand
- Some items have real-time updates

Please analyze and provide:
1. Root cause analysis of the re-render issue
2. Specific code optimizations (useMemo, useCallback, React.memo)
3. State management refactoring suggestions
4. Performance testing methodology

Component code:
[Insert your component code here]`,
    description: 'Identify and fix React component performance bottlenecks with expert analysis',
    category: 'programming',
    tags: ['react', 'performance', 'debugging', 'frontend'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-001',
    rating: 4.8,
    savedCount: 1243,
    createdAt: daysAgo(5),
    updatedAt: daysAgo(2),
  },
  {
    id: 'prompt-002',
    title: 'Write Python API Endpoint',
    content: `You are a Python backend developer. Create a RESTful API endpoint for user registration.

Requirements:
- Framework: FastAPI
- Database: PostgreSQL with SQLAlchemy
- Validation: Pydantic models
- Authentication: JWT tokens
- Rate limiting: 100 requests per minute

Endpoint should:
1. Accept email, password, and profile data
2. Validate email format and password strength
3. Hash password with bcrypt
4. Create user record
5. Send verification email
6. Return appropriate status codes

Include error handling for:
- Duplicate email
- Invalid input
- Rate limit exceeded`,
    description: 'Generate a complete user registration API endpoint with FastAPI',
    category: 'programming',
    tags: ['python', 'fastapi', 'api', 'backend'],
    targetModels: ['chatgpt', 'claude', 'deepseek'],
    difficulty: 'intermediate',
    authorId: 'user-002',
    rating: 4.6,
    savedCount: 892,
    createdAt: daysAgo(12),
    updatedAt: daysAgo(10),
  },
  {
    id: 'prompt-003',
    title: 'Explain TypeScript Generics',
    content: `You are an expert TypeScript educator. Explain TypeScript generics to a JavaScript developer who is learning TypeScript.

Please cover:
1. What generics are and why they're useful
2. Basic generic syntax with examples
3. Generic constraints
4. Generic interfaces and classes
5. Common patterns in real-world code

Provide 3 progressive examples:
- Simple generic function
- Generic React component props
- Generic data fetching hook

Use clear explanations with code snippets. Avoid jargon without explanation.`,
    description: 'Learn TypeScript generics with progressive examples and clear explanations',
    category: 'programming',
    tags: ['typescript', 'learning', 'basics'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-003',
    rating: 4.9,
    savedCount: 2341,
    createdAt: daysAgo(30),
    updatedAt: daysAgo(28),
  },
  {
    id: 'prompt-004',
    title: 'SQL Query Optimization',
    content: `You are a database performance expert. Help me optimize this slow SQL query.

Query details:
- Running on PostgreSQL 14
- Query takes 30+ seconds on 10M rows
- Multiple JOINs across 5 tables
- Complex WHERE clause with date ranges
- ORDER BY on non-indexed column

Please provide:
1. Analysis of current query execution plan
2. Index recommendations
3. Query rewriting suggestions
4. Denormalization considerations
5. Expected performance improvements

Here's the query:
[Insert your SQL query here]`,
    description: 'Optimize slow SQL queries with indexing and restructuring strategies',
    category: 'programming',
    tags: ['sql', 'database', 'optimization', 'postgresql'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-001',
    rating: 4.7,
    savedCount: 567,
    createdAt: daysAgo(8),
    updatedAt: daysAgo(6),
  },
  {
    id: 'prompt-005',
    title: 'Code Review Checklist Generator',
    content: `You are a senior software engineer conducting a code review. Generate a comprehensive code review checklist for a pull request.

Context:
- Language: [specify language]
- Framework: [specify framework]
- Change type: [feature/bugfix/refactor]
- Team size: [number]
- Code review culture: [strict/balanced/lenient]

Generate checklist covering:
1. Code correctness and logic
2. Error handling and edge cases
3. Security vulnerabilities
4. Performance implications
5. Testing coverage
6. Documentation
7. Code style and conventions
8. Architectural concerns

Format as actionable items the reviewer can check off.`,
    description: 'Generate tailored code review checklists for any type of pull request',
    category: 'programming',
    tags: ['code-review', 'best-practices', 'teamwork'],
    targetModels: ['chatgpt', 'claude', 'cursor'],
    difficulty: 'intermediate',
    authorId: 'user-004',
    rating: 4.5,
    savedCount: 389,
    createdAt: daysAgo(15),
    updatedAt: daysAgo(14),
  },
  {
    id: 'prompt-006',
    title: 'Write Unit Tests for React Hook',
    content: `You are a testing expert. Write comprehensive unit tests for this custom React hook using React Testing Library and Jest.

Hook name: [specify hook name]
Hook purpose: [describe what it does]

Test coverage should include:
1. Initial state verification
2. State updates on various actions
3. Edge cases and boundary conditions
4. Error handling
5. Cleanup behavior
6. Async operations if applicable

Provide:
- Test file structure
- Mock implementations if needed
- Assertions with meaningful error messages
- Code coverage goals

Here's the hook code:
[Insert hook code here]`,
    description: 'Generate comprehensive unit tests for custom React hooks',
    category: 'programming',
    tags: ['testing', 'react', 'jest', 'quality'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-002',
    rating: 4.4,
    savedCount: 234,
    createdAt: daysAgo(20),
    updatedAt: daysAgo(18),
  },
  {
    id: 'prompt-007',
    title: 'Docker Compose Multi-Service Setup',
    content: `You are a DevOps engineer. Create a Docker Compose configuration for a microservices architecture.

Services needed:
1. Frontend (React/Next.js)
2. Backend API (Node.js/Express)
3. PostgreSQL database
4. Redis cache
5. Nginx reverse proxy
6. Monitoring (Prometheus + Grafana)

For each service, specify:
- Base image and version
- Environment variables
- Volume mounts
- Network configuration
- Health checks
- Restart policies
- Resource limits

Include:
- Development and production overrides
- Secrets management approach
- Logging configuration`,
    description: 'Create production-ready Docker Compose for microservices',
    category: 'programming',
    tags: ['docker', 'devops', 'microservices', 'infrastructure'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-005',
    rating: 4.6,
    savedCount: 678,
    createdAt: daysAgo(10),
    updatedAt: daysAgo(7),
  },
  {
    id: 'prompt-008',
    title: 'CSS Flexbox Layout Generator',
    content: `You are a CSS layout expert. Create a flexbox layout for the following design.

Design requirements:
- Layout type: [card grid / navbar / sidebar main / footer / dashboard]
- Responsive breakpoints: mobile (320px), tablet (768px), desktop (1024px)
- Spacing: [gap values]
- Alignment: [center / space-between / etc]
- Wrapping behavior: [wrap / nowrap]

Provide:
1. Complete CSS code with comments
2. HTML structure
3. Responsive adjustments
4. Browser compatibility notes
5. Alternative grid solution if appropriate

Describe your layout or attach image:
[Insert description or reference]`,
    description: 'Generate flexbox layouts for any responsive design need',
    category: 'programming',
    tags: ['css', 'flexbox', 'responsive', 'frontend'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-003',
    rating: 4.3,
    savedCount: 456,
    createdAt: daysAgo(25),
    updatedAt: daysAgo(23),
  },
  {
    id: 'prompt-009',
    title: 'GraphQL Schema Design',
    content: `You are a GraphQL expert. Design a complete GraphQL schema for a [describe your application].

Requirements:
- Entities: [list main entities and relationships]
- Operations: [CRUD, search, filtering needed]
- Authentication: [JWT/OAuth/etc]
- Real-time: [subscriptions needed?]
- Pagination: [cursor/offset based]

Deliver:
1. Type definitions with descriptions
2. Query and Mutation resolvers
3. Subscription definitions if needed
4. Input types for mutations
5. Fragment examples for common queries
6. Performance considerations (N+1 problem, DataLoader)

Best practices to follow:
- Semantic naming
- Nullable vs non-null fields
- Connection patterns for lists`,
    description: 'Design production-ready GraphQL schemas with best practices',
    category: 'programming',
    tags: ['graphql', 'api', 'schema', 'backend'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-001',
    rating: 4.7,
    savedCount: 312,
    createdAt: daysAgo(18),
    updatedAt: daysAgo(15),
  },
  {
    id: 'prompt-010',
    title: 'Git Branch Strategy Advisor',
    content: `You are a Git workflow consultant. Recommend a branching strategy for my team.

Team context:
- Team size: [number]
- Release cadence: [daily/weekly/monthly]
- Deployment: [CI/CD or manual]
- Product type: [SaaS/mobile/library]
- Experience level: [junior/mixed/senior]

Current pain points:
[List specific issues]

Recommend:
1. Branch naming conventions
2. Merge vs rebase decision
3. PR/MR workflow
4. Release tagging strategy
5. Hotfix procedure
6. Code freeze periods if any

Include:
- Visual diagram of the workflow
- Example commands for common operations
- CI/CD integration points`,
    description: 'Get tailored Git branching strategy recommendations',
    category: 'programming',
    tags: ['git', 'workflow', 'devops', 'teamwork'],
    targetModels: ['chatgpt', 'claude', 'cursor'],
    difficulty: 'intermediate',
    authorId: 'user-004',
    rating: 4.5,
    savedCount: 567,
    createdAt: daysAgo(22),
    updatedAt: daysAgo(20),
  },

  // Marketing Prompts (10)
  {
    id: 'prompt-011',
    title: 'Product Launch Email Sequence',
    content: `You are an email marketing expert. Create a 5-email sequence for a product launch.

Product: [describe your product]
Target audience: [describe audience]
Price point: [price]
Launch date: [date]

Email sequence:
1. Pre-launch teaser (7 days before)
2. Launch announcement (day 0)
3. Social proof & testimonials (day 2)
4. Feature deep-dive (day 5)
5. Last chance + urgency (day 7)

For each email provide:
- Subject line (A/B test options)
- Preview text
- Headline
- Body copy
- CTA button text
- Personalization tokens
- Send time recommendation`,
    description: 'Create a complete product launch email sequence',
    category: 'marketing',
    tags: ['email', 'launch', 'conversion', 'copywriting'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-006',
    rating: 4.8,
    savedCount: 1892,
    createdAt: daysAgo(6),
    updatedAt: daysAgo(4),
  },
  {
    id: 'prompt-012',
    title: 'Landing Page Copy Generator',
    content: `You are a conversion copywriter. Write copy for a SaaS landing page.

Product: [describe your product]
Unique selling proposition: [USP]
Target audience: [audience]
Pricing: [pricing model]
Social proof available: [testimonials, stats, logos]

Page sections to write:
1. Hero section
   - Main headline
   - Subheadline
   - CTA button text
2. Problem/solution section
3. Features section (3-5 features)
4. Social proof section
5. Pricing section
6. FAQ section
7. Final CTA

Use the PAS framework where appropriate.
Include power words and urgency triggers naturally.`,
    description: 'Generate high-converting landing page copy for any product',
    category: 'marketing',
    tags: ['landing-page', 'saas', 'conversion', 'copywriting'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-006',
    rating: 4.7,
    savedCount: 2341,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(1),
  },
  {
    id: 'prompt-013',
    title: 'Social Media Content Calendar',
    content: `You are a social media strategist. Create a 30-day content calendar for [brand/company].

Brand voice: [describe tone]
Platforms: [Instagram, LinkedIn, Twitter, TikTok]
Goals: [awareness, engagement, leads, etc]
Target audience: [audience description]
Resources: [images, videos, UGC available]

For each day provide:
- Platform
- Content type
- Caption
- Hashtags
- Best posting time
- Engagement prompt
- Visual asset needed

Content mix:
- 40% educational
- 30% engaging/interactive
- 20% promotional
- 10% behind-the-scenes

Include:
- Theme weeks or campaigns
- Repurposing strategy
- Engagement tactics`,
    description: 'Create a 30-day social media content calendar with daily posts',
    category: 'marketing',
    tags: ['social-media', 'content', 'calendar', 'strategy'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-007',
    rating: 4.6,
    savedCount: 1567,
    createdAt: daysAgo(9),
    updatedAt: daysAgo(7),
  },
  {
    id: 'prompt-014',
    title: 'Ad Copy A/B Test Generator',
    content: `You are a paid advertising specialist. Generate ad copy for A/B testing.

Platform: [Google/Facebook/LinkedIn/Twitter]
Campaign objective: [conversions/traffic/awareness]
Product/Service: [describe]
Target audience: [audience]
Budget: [budget range]
Current pain points: [what's not working]

Generate 5 ad variations testing:
1. Hook/headline variations
2. Benefit vs feature focus
3. Emotional vs rational appeals
4. Different CTAs
5. Length variations (short vs long)

For each ad provide:
- Primary text
- Headline
- Description (if applicable)
- CTA button
- Image/creative suggestions
- Hypothesis being tested

Include:
- Expected CTR ranges
- Testing methodology
- Statistical significance requirements`,
    description: 'Generate multiple ad copy variations for systematic A/B testing',
    category: 'marketing',
    tags: ['advertising', 'pAId-ads', 'testing', 'conversion'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-008',
    rating: 4.5,
    savedCount: 456,
    createdAt: daysAgo(14),
    updatedAt: daysAgo(12),
  },
  {
    id: 'prompt-015',
    title: 'Value Proposition Statement',
    content: `You are a positioning expert. Help me craft a compelling value proposition.

Product/Service: [describe]
Target customer: [be specific]
Problem I solve: [customer's paint points]
Alternatives they use: [competitors/workarounds]
My unique advantage: [differentiation]

Create:
1. One-line value proposition
2. Extended version (2-3 sentences)
3. Supporting claims (3 bullet points)
4. Proof points for each claim
5. Headline + subheadline for website

Frameworks to consider:
- Steve Blank: "We help X do Y by Z"
- Geoff Moore: "For [target] who [need], [product] is a [category] that [benefit]"
- Clayton Christensen: Jobs-to-be-done

Test clarity with:
- Would a stranger understand what I do?
- Would they care?
- Would they believe me?`,
    description: 'Craft a clear, compelling value proposition statement',
    category: 'marketing',
    tags: ['positioning', 'branding', 'strategy', 'startup'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-006',
    rating: 4.9,
    savedCount: 2891,
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },

  // Writing Prompts (10)
  {
    id: 'prompt-016',
    title: 'Blog Post Outline Generator',
    content: `You are a content strategist. Create a detailed outline for a blog post.

Topic: [your topic]
Target keyword: [primary keyword]
Word count target: [word count]
Target audience: [audience level]
Content type: [how-to/list/guide/opinion/case-study]
Goal: [traffic, leads, thought-leadership]

Deliver:
1. SEO-optimized title options (5)
2. Meta description (155 characters)
3. Introduction structure
4. H2 and H3 headings
5. Key points for each section
6. Internal linking opportunities
7. FAQ section questions
8. Conclusion with CTA

Include:
- Search intent match
- Competitor content gaps to fill
- Featured snippet opportunity
- Statistics or data points to cite`,
    description: 'Create SEO-optimized blog post outlines with keyword targeting',
    category: 'writing',
    tags: ['blog', 'seo', 'content', 'strategy'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-009',
    rating: 4.7,
    savedCount: 3421,
    createdAt: daysAgo(4),
    updatedAt: daysAgo(2),
  },
  {
    id: 'prompt-017',
    title: 'Technical Documentation Writer',
    content: `You are a technical writer. Create documentation for [software/API/tool].

Audience: [developers, users, admins]
Documentation type: [API reference, tutorial, guide, changelog]

Structure:
1. Overview/Introduction
   - What it does
   - Key features
   - Prerequisites
2. Quick Start
   - Installation
   - Basic usage
   - First example
3. Core Concepts
   - Main abstractions
   - How they relate
4. API Reference
   - Endpoints/methods
   - Parameters
   - Return values
   - Error codes
5. Examples
   - Common use cases
   - Edge cases
6. Troubleshooting
   - Common errors
   - Solutions
7. Changelog

Style:
- Concise, scannable
- Code-first with explanations
- Consistent terminology`,
    description: 'Create comprehensive technical documentation',
    category: 'writing',
    tags: ['documentation', 'technical', 'api', 'developer-experience'],
    targetModels: ['chatgpt', 'claude', 'cursor'],
    difficulty: 'advanced',
    authorId: 'user-001',
    rating: 4.6,
    savedCount: 567,
    createdAt: daysAgo(11),
    updatedAt: daysAgo(9),
  },
  {
    id: 'prompt-018',
    title: 'Narrative Story Writer',
    content: `You are a creative writing coach. Help me write a compelling story.

Genre: [fiction genre]
Theme: [central theme]
Length: [short story, novella, novel chapter]
POV: [first, third limited, omniscient]
Tone: [literary, commercial, experimental]

Provide:
1. Opening hook (first 200 words)
2. Character profiles
   - Protagonist
   - Antagonist
   - Key supporting
3. Setting description
4. Plot outline
   - Inciting incident
   - Rising action
   - Climax
   - Resolution
5. Scene-by-scene breakdown
6. Dialogue examples
7. Sensory detail suggestions

Writing style notes:
- Show, don't tell examples
- Active voice usage
- Pacing variations
- Emotional beats`,
    description: 'Craft compelling narratives with structured story elements',
    category: 'writing',
    tags: ['creative', 'fiction', 'storytelling', 'narrative'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-010',
    rating: 4.4,
    savedCount: 789,
    createdAt: daysAgo(16),
    updatedAt: daysAgo(14),
  },
  {
    id: 'prompt-019',
    title: 'Newsletter Writer',
    content: `You are an email newsletter expert. Write an engaging newsletter issue.

Newsletter theme: [topic/focus]
Audience: [subscribers description]
Format: [curated, original, mixed]
Frequency: [daily/weekly/monthly]

Section structure:
1. Subject line options (3)
2. Preview text
3. Greeting/personalization
4. Hook/teaser
5. Main content
   - Key insight or story
   - Actionable advice
   - Examples/data
6. Quick links section
7. Spotlight/featured item
8. CTA (reply, click, share)
9. Sign-off

Tone guidelines:
- Conversational yet valuable
- Scannable format
- Personality-forward
- Mobile-friendly (short paragraphs)`,
    description: 'Write engaging newsletter content that subscribers actually read',
    category: 'writing',
    tags: ['newsletter', 'email', 'audience-building'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-009',
    rating: 4.5,
    savedCount: 1234,
    createdAt: daysAgo(7),
    updatedAt: daysAgo(5),
  },
  {
    id: 'prompt-020',
    title: 'White Paper Structure',
    content: `You are a B2B content writer. Create a white paper outline on [topic].

Target audience: [executives, managers, practitioners]
Purpose: [lead generation, thought leadership, education]
Length: [page count]
Company positioning: [innovator, expert, challenger]

Structure:
1. Executive Summary
   - Problem statement
   - Key findings
   - Recommendation
2. Problem Overview
   - Industry context
   - Pain point deep-dive
   - Cost of inaction
3. Solution Framework
   - Our approach
   - Methodology
   - Differentiation
4. Implementation Guide
   - Steps
   - Timeline
   - Resources needed
5. Case Studies/Proof
   - Before/after
   - Metrics achieved
6. Recommendations
   - Immediate actions
   - Long-term strategy
7. About [Company]
8. Call to Action

Design notes:
- Data visualization suggestions
- Pull quote opportunities
- Sidebar topics`,
    description: 'Create authoritative white papers that generate leads',
    category: 'writing',
    tags: ['white-paper', 'b2b', 'lead-generation', 'thought-leadership'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-009',
    rating: 4.6,
    savedCount: 456,
    createdAt: daysAgo(19),
    updatedAt: daysAgo(17),
  },

  // SEO Prompts (5)
  {
    id: 'prompt-021',
    title: 'Keyword Research Strategy',
    content: `You are an SEO specialist. Develop a keyword research strategy for [website/business].

Industry: [your industry]
Target market: [geography, language]
Current traffic: [monthly visitors]
Goals: [traffic, leads, sales]
Competition level: [high/medium/low]

Deliver:
1. Seed keyword list (50+)
2. Long-tail opportunities
3. Question-based keywords
4. Commercial intent keywords
5. Content gap analysis
6. Priority matrix (impact vs effort)
7. Search volume estimates
8. Keyword clustering by topic

Tools to reference:
- Google Keyword Planner
- Ahrefs/SEMrush data
- Google Suggest
- People Also Ask
- Competitor analysis

Output:
- Keyword spreadsheet structure
- Monthly tracking framework
- Quick win opportunities`,
    description: 'Develop comprehensive keyword research strategies for organic growth',
    category: 'seo',
    tags: ['keywords', 'research', 'strategy', 'organic-traffic'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-011',
    rating: 4.7,
    savedCount: 1892,
    createdAt: daysAgo(5),
    updatedAt: daysAgo(3),
  },
  {
    id: 'prompt-022',
    title: 'Meta Tags Optimizer',
    content: `You are an SEO copywriter. Optimize meta tags for [page URL or description].

Current page: [describe page content]
Target keyword: [primary keyword]
Secondary keywords: [list]
Character constraints: Title (60), Description (160)

Provide 5 variations each:
1. Title tags
   - Keyword placement tests
   - Power word variations
   - Brand inclusion variants
2. Meta descriptions
   - CTA-focused
   - Benefit-focused
   - Question-based
   - Urgency-driven

Additional deliverables:
- Open Graph tags
- Twitter Card tags
- Schema markup suggestions
- H1 tag recommendations
- URL slug suggestions

A/B test recommendation:
- Which variation to test first
- Expected CTR impact
- Testing timeline`,
    description: 'Generate optimized meta tags for better click-through rates',
    category: 'seo',
    tags: ['meta-tags', 'on-page-seo', 'ctr', 'technical-seo'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-011',
    rating: 4.5,
    savedCount: 2341,
    createdAt: daysAgo(8),
    updatedAt: daysAgo(6),
  },

  // Business Prompts (5)
  {
    id: 'prompt-023',
    title: 'Business Plan Executive Summary',
    content: `You are a business plan writer. Create an executive summary for a business plan.

Company: [describe your business]
Industry: [industry]
Stage: [idea/startup/growth/mature]
Funding sought: [amount if applicable]

Sections:
1. Business Overview
   - Mission statement
   - Unique value proposition
   - Legal structure
2. Products/Services
   - What you offer
   - Pricing model
   - Competitive advantage
3. Market Analysis
   - Target market size
   - Growth trends
   - Customer segments
4. Competitive Landscape
   - Direct competitors
   - Indirect competitors
   - Your differentiation
5. Marketing Strategy
   - Channels
   - Customer acquisition cost
   - Lifetime value
6. Financial Highlights
   - Revenue projections (3 years)
   - Break-even point
   - Key metrics
7. Team
   - Key personnel
   - Advisory board

Length: 1-2 pages, investor-ready`,
    description: 'Create compelling executive summaries for business plans',
    category: 'business',
    tags: ['business-plan', 'startup', 'fundraising', 'strategy'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-012',
    rating: 4.8,
    savedCount: 1567,
    createdAt: daysAgo(4),
    updatedAt: daysAgo(2),
  },
  {
    id: 'prompt-024',
    title: 'SWOT Analysis Facilitator',
    content: `You are a business strategy consultant. Facilitate a comprehensive SWOT analysis.

Company/Project: [describe]
Industry: [sector]
Timeline: [current state assessment]

Analyze:
1. STRENGTHS (Internal, Positive)
   - What advantages do we have?
   - What do we do better than anyone?
   - What unique resources can we draw upon?
   - What do customers see as our strengths?

2. WEAKNESSES (Internal, Negative)
   - What could we improve?
   - Where do we have fewer resources than others?
   - What are our cost disadvantages?
   - What are our capability gaps?

3. OPPORTUNITIES (External, Positive)
   - What market trends favor us?
   - What external changes could benefit us?
   - What partnerships are possible?
   - Where are our competitors weak?

4. THREATS (External, Negative)
   - What obstacles do we face?
   - What is our competition doing?
   - Are there regulatory changes coming?
   - Is technology threatening our position?

Output:
- Prioritized matrix
- Strategic implications
- Action items per quadrant`,
    description: 'Conduct thorough SWOT analysis with actionable insights',
    category: 'business',
    tags: ['strategy', 'analysis', 'planning', 'consulting'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-012',
    rating: 4.6,
    savedCount: 1892,
    createdAt: daysAgo(9),
    updatedAt: daysAgo(7),
  },

  // Education Prompts (5)
  {
    id: 'prompt-025',
    title: 'Lesson Plan Creator',
    content: `You are an instructional designer. Create a lesson plan for teaching [topic].

Subject: [subject area]
Grade level: [K-12, college, professional]
Duration: [class period length]
Learning objectives: [what students should learn]
Prerequisites: [prior knowledge needed]

Lesson structure:
1. Warm-up/Introduction (5-10 min)
   - Hook activity
   - Prior knowledge activation
   - Objective announcement
2. Direct Instruction (15-20 min)
   - Key concepts
   - Examples
   - Visual aids
3. Guided Practice (15-20 min)
   - Collaborative activity
   - Teacher scaffolding
   - Formative assessment
4. Independent Practice (15-20 min)
   - Individual work
   - Differentiated options
5. Closure/Assessment (5-10 min)
   - Summary
   - Exit ticket
   - Preview next lesson

Include:
- Materials needed
- Differentiation strategies
- Assessment rubric
- Homework/extension activities`,
    description: 'Create structured lesson plans with engaging activities',
    category: 'education',
    tags: ['lesson-plan', 'teaching', 'curriculum', 'instructional-design'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-013',
    rating: 4.7,
    savedCount: 2134,
    createdAt: daysAgo(6),
    updatedAt: daysAgo(4),
  },
  {
    id: 'prompt-026',
    title: 'Study Guide Generator',
    content: `You are an academic tutor. Create a comprehensive study guide for [subject/topic].

Course: [course name]
Exam type: [multiple choice, essay, practical]
Time until exam: [weeks]
Student level: [high school, undergrad, grad]

Study guide structure:
1. Topic Overview
   - Key concepts summary
   - Learning objectives
   - Why this matters
2. Detailed Notes
   - Section by section breakdown
   - Important definitions
   - Formulas/equations (if applicable)
   - Diagrams/visual aids descriptions
3. Practice Questions
   - Multiple choice (10)
   - Short answer (5)
   - Essay prompts (2-3)
   - Answer key with explanations
4. Study Strategies
   - Memorization techniques
   - Problem-solving approaches
   - Time management tips
5. Quick Reference
   - Cheat sheet format
   - Key terms glossary
   - Common pitfalls to avoid`,
    description: 'Generate effective study guides for exam preparation',
    category: 'education',
    tags: ['study-guide', 'exam-prep', 'learning', 'academic'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-013',
    rating: 4.8,
    savedCount: 3456,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(1),
  },

  // Research Prompts (5)
  {
    id: 'prompt-027',
    title: 'Literature Review Helper',
    content: `You are an academic researcher. Help structure a literature review for [topic].

Research question: [your question]
Field: [discipline]
Paper length: [word count]
Audience: [academic committee, journal]

Provide:
1. Introduction framework
   - Background context
   - Problem statement
   - Scope and objectives
2. Search Strategy
   - Database recommendations
   - Keywords and combinations
   - Inclusion/exclusion criteria
   - Years covered
3. Thematic Organization
   - Major themes identified
   - Section breakdown
   - How themes connect
4. Critical Analysis Framework
   - How to evaluate sources
   - Contradictions to address
   - Gaps to highlight
5. Synthesis Approach
   - Cross-source comparisons
   - Theoretical frameworks
   - Methodological considerations
6. Conclusion Structure
   - Summary of findings
   - Research gaps
   - Future directions

Citation style: [APA, MLA, Chicago, Harvard]`,
    description: 'Structure comprehensive literature reviews for academic papers',
    category: 'research',
    tags: ['academic', 'literature-review', 'thesis', 'research-methods'],
    targetModels: ['claude', 'perplexity'],
    difficulty: 'advanced',
    authorId: 'user-014',
    rating: 4.6,
    savedCount: 789,
    createdAt: daysAgo(12),
    updatedAt: daysAgo(10),
  },
  {
    id: 'prompt-028',
    title: 'Research Methodology Advisor',
    content: `You are a research methodology expert. Advise on research methods for [study description].

Research goal: [what you want to discover]
Discipline: [field]
Data availability: [primary, secondary, both]
Timeline: [research duration]
Budget: [constraints if any]

Recommend:
1. Research Design
   - Qualitative, quantitative, or mixed
   - Rationale for choice
   - Limitations to acknowledge
2. Data Collection Methods
   - Surveys, interviews, observations
   - Sampling strategy
   - Instruments needed
3. Data Analysis Approach
   - Statistical tests (quantitative)
   - Coding strategy (qualitative)
   - Software recommendations
4. Validity & Reliability
   - Threats to address
   - Controls to implement
   - Quality checks
5. Ethical Considerations
   - IRB requirements
   - Informed consent
   - Data protection

Include:
- Timeline for each phase
- Resource requirements
- Alternative approaches`,
    description: 'Get expert guidance on research methodology selection',
    category: 'research',
    tags: ['methodology', 'research-design', 'academic', 'data-analysis'],
    targetModels: ['claude', 'chatgpt'],
    difficulty: 'advanced',
    authorId: 'user-014',
    rating: 4.5,
    savedCount: 567,
    createdAt: daysAgo(15),
    updatedAt: daysAgo(13),
  },

  // Resume/Career Prompts (5)
  {
    id: 'prompt-029',
    title: 'Resume Writer Pro',
    content: `You are a professional resume writer. Create a compelling resume for [role/industry].

Current role: [your position]
Target role: [position you want]
Industry: [target industry]
Experience level: [years]
Key achievements: [list 3-5]

Create resume sections:
1. Professional Summary
   - 3-4 lines maximum
   - Results-focused
   - Keywords for ATS
2. Core Competencies
   - 8-12 skills
   - Mix of hard and soft skills
   - Industry-relevant keywords
3. Professional Experience
   - Reverse chronological
   - 3-5 bullets per role
   - Action verbs + results
   - Quantified achievements
4. Education
   - Degrees, certifications
   - Relevant coursework if early career
5. Additional Sections
   - Projects, publications, awards
   - Technical skills
   - Languages

Format:
- ATS-friendly
- Clean, scannable layout
- Consistent punctuation
- Action verb suggestions`,
    description: 'Create ATS-optimized resumes that get interviews',
    category: 'resume',
    tags: ['resume', 'career', 'job-search', 'ats'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-015',
    rating: 4.9,
    savedCount: 4123,
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: 'prompt-030',
    title: 'Cover Letter Customizer',
    content: `You are a career coach. Write a tailored cover letter for [position].

Position: [job title]
Company: [company name]
My background: [your experience]
Why this role: [your motivation]
Company research: [what you know about them]

Structure:
1. Header
   - Contact info
   - Date
   - Recipient info
2. Opening Paragraph
   - Position applied for
   - How you learned about it
   - Brief hook about fit
3. Body Paragraph 1
   - Relevant experience
   - Specific achievement
   - Connection to role requirements
4. Body Paragraph 2
   - Why this company
   - Cultural fit
   - What you'll contribute
5. Closing Paragraph
   - Reiterate interest
   - Call to action
   - Thank you

Tone: Professional but authentic
Length: 3-4 paragraphs, under 400 words`,
    description: 'Write personalized cover letters that stand out',
    category: 'resume',
    tags: ['cover-letter', 'career', 'job-search', 'application'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-015',
    rating: 4.7,
    savedCount: 2891,
    createdAt: daysAgo(5),
    updatedAt: daysAgo(3),
  },

  // Interview Prompts (5)
  {
    id: 'prompt-031',
    title: 'Interview Question Prep',
    content: `You are an interview coach. Help me prepare for [type] interview.

Role: [target position]
Company: [company name/type]
Interview type: [behavioral, technical, case, panel]
Experience level: [your level]

Generate:
1. Top 15 Likely Questions
   - Behavioral (STAR format)
   - Technical/role-specific
   - Situational
   - Culture fit
2. Model Answers for Each
   - Structure (STAR for behavioral)
   - Key points to hit
   - What to avoid
   - Follow-up questions to expect
3. Questions to Ask
   - About the role
   - About the team
   - About the company
   - About growth

Also include:
- Common red flags to avoid
- Body language tips
- How to handle gaps/weaknesses
- Post-interview follow-up template`,
    description: 'Prepare comprehensive answers for any interview type',
    category: 'interview',
    tags: ['interview', 'career', 'job-search', 'preparation'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-015',
    rating: 4.8,
    savedCount: 3234,
    createdAt: daysAgo(4),
    updatedAt: daysAgo(2),
  },
  {
    id: 'prompt-032',
    title: 'Technical Interview Mock',
    content: `You are a technical interviewer at [company type]. Conduct a mock interview.

Role: [Software Engineer, Data Scientist, etc.]
Tech stack: [languages, frameworks]
Experience required: [level]

Interview structure:
1. Introduction (5 min)
   - Icebreaker
   - Resume walkthrough
2. Technical Questions (20 min)
   - Concept questions
   - Coding challenge
   - System design (if senior)
3. Problem-Solving (15 min)
   - Algorithmic thinking
   - Edge cases
   - Optimization
4. Q&A (10 min)

For coding questions:
- Provide problem statement
- Give hints if stuck
- Review solution approach
- Discuss time/space complexity

Feedback after:
- What went well
- Areas to improve
- Study recommendations`,
    description: 'Practice technical interviews with realistic mock sessions',
    category: 'interview',
    tags: ['technical-interview', 'coding', 'career', 'preparation'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-016',
    rating: 4.6,
    savedCount: 1567,
    createdAt: daysAgo(8),
    updatedAt: daysAgo(6),
  },

  // AI Agents Prompts (5)
  {
    id: 'prompt-033',
    title: 'AI Agent System Prompt',
    content: `You are an AI prompt engineer. Create a system prompt for an AI agent.

Agent role: [what the agent does]
Interaction type: [chatbot, autonomous, tool-using]
Personality: [professional, friendly, technical]
Knowledge domain: [what it should know]
Tools available: [APIs, databases, functions]

System prompt should define:
1. Identity & Role
   - Who the agent is
   - Primary function
   - Tone and style
2. Capabilities
   - What it can do
   - Tools it can use
   - Knowledge boundaries
3. Limitations
   - What it cannot do
   - When to escalate
   - Safety constraints
4. Interaction Guidelines
   - Response format
   - Clarification handling
   - Error recovery
5. Examples
   - Ideal interactions
   - Edge cases

Output:
- Complete system prompt
- User message templates
- Error handling flows`,
    description: 'Create effective system prompts for AI agents',
    category: 'ai-agents',
    tags: ['ai-agents', 'system-prompt', 'llm', 'prompt-engineering'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-001',
    rating: 4.9,
    savedCount: 2134,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(1),
  },
  {
    id: 'prompt-034',
    title: 'RAG System Design',
    content: `You are an AI architect. Design a Retrieval-Augmented Generation (RAG) system.

Use case: [describe application]
Document types: [PDFs, web pages, databases, etc.]
Query volume: [expected queries per day]
Latency requirement: [response time needed]

Design components:
1. Document Processing
   - Ingestion pipeline
   - Chunking strategy
   - Metadata extraction
2. Embedding Strategy
   - Model choice
   - Embedding dimensions
   - Batch processing
3. Vector Database
   - Provider recommendation
   - Index type
   - Similarity metric
4. Retrieval Strategy
   - Top-k selection
   - Reranking approach
   - Hybrid search (keyword + semantic)
5. Generation
   - Context window management
   - Prompt template
   - Citation handling

Include:
- Architecture diagram description
- Cost estimates
- Scaling considerations
- Evaluation metrics`,
    description: 'Design production RAG systems for AI applications',
    category: 'ai-agents',
    tags: ['rag', 'llm', 'ai-architecture', 'vector-database'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-001',
    rating: 4.7,
    savedCount: 892,
    createdAt: daysAgo(7),
    updatedAt: daysAgo(5),
  },

  // Image Prompts (5)
  {
    id: 'prompt-035',
    title: 'Midjourney Prompt Engineer',
    content: `You are a Midjourney prompt expert. Create prompts for image generation.

Subject: [what to generate]
Style: [photorealistic, artistic, abstract]
Mood: [dark, light, mysterious, joyful]
Aspect ratio: [--ar value]
Version: [--v value, default 5 or 6]

For each image, provide:
1. Core prompt structure
   - Subject description
   - Style modifiers
   - Lighting specifications
   - Camera angle/perspective
   - Quality parameters
2. Parameter flags
   - --ar (aspect ratio)
   - --v (version)
   - --style (raw, etc.)
   - --s (stylize)
   - --c (chaos)
3. Negative prompt (what to avoid)
4. Reference images description (if needed)

Example format:
Subject, style, lighting, camera --ar 16:9 --v 6 --style raw --s 250

Generate 5 variations with different artistic approaches.`,
    description: 'Create professional Midjourney prompts for any image style',
    category: 'image-prompts',
    tags: ['midjourney', 'image-generation', 'ai-art', 'prompts'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-017',
    rating: 4.8,
    savedCount: 1876,
    createdAt: daysAgo(6),
    updatedAt: daysAgo(4),
  },
  {
    id: 'prompt-036',
    title: 'DALL-E Photo Prompt',
    content: `You are a DALL-E prompt expert. Create prompts for photorealistic images.

Subject: [what to photograph]
Setting: [location, environment]
Time: [time of day, lighting]
Mood: [atmosphere desired]

Prompt structure:
1. Main subject
   - Detailed physical description
   - Action/pose
   - Expression
2. Environment
   - Background details
   - Depth of field
   - Atmospheric elements
3. Technical photography terms
   - Camera type (DSLR, medium format)
   - Lens (35mm, 85mm, etc.)
   - Aperture/f-stop
   - Lighting setup
   - Film type or digital sensor
4. Quality modifiers
   - Resolution
   - Color profile
   - Post-processing style

Generate 3 prompt variations:
- Close-up portrait style
- Environmental portrait
- Editorial/documentary style`,
    description: 'Create photorealistic DALL-E prompts using photography terms',
    category: 'image-prompts',
    tags: ['dalle', 'photorealistic', 'ai-art', 'photography'],
    targetModels: ['chatgpt', 'dalle'],
    difficulty: 'intermediate',
    authorId: 'user-017',
    rating: 4.6,
    savedCount: 1456,
    createdAt: daysAgo(9),
    updatedAt: daysAgo(7),
  },

  // Video Prompts (5)
  {
    id: 'prompt-037',
    title: 'YouTube Script Generator',
    content: `You are a YouTube content strategist. Write a script for a video.

Channel niche: [your topic area]
Video topic: [specific subject]
Target length: [minutes]
Video type: [tutorial, vlog, commentary, review]
Audience: [beginners, enthusiasts, experts]

Script structure:
1. Hook (0-30 seconds)
   - Attention-grabbing opening
   - Promise of value
   - Tease what's coming
2. Intro (30-60 seconds)
   - Channel introduction if new
   - Brief agenda
   - Set expectations
3. Main Content (80% of time)
   - Segmented with timestamps
   - Clear transitions
   - Visual suggestions
   - Engagement moments
4. CTA Section (1-2 minutes)
   - Like, subscribe, comment
   - Community engagement
   - Call to action
5. Outro (30 seconds)
   - Summary
   - Next video tease
   - End screen elements

Include:
- Thumbnail concept
- Title options (5)
- Tags/keywords
- Timestamps for description`,
    description: 'Write engaging YouTube scripts that keep viewers watching',
    category: 'video-prompts',
    tags: ['youtube', 'script', 'content-creation', 'video'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-018',
    rating: 4.7,
    savedCount: 2134,
    createdAt: daysAgo(5),
    updatedAt: daysAgo(3),
  },
  {
    id: 'prompt-038',
    title: 'TikTok Script Writer',
    content: `You are a TikTok creator. Write scripts for viral short-form videos.

Niche: [your content category]
Goal: [views, followers, sales, education]
Style: [trending, evergreen, educational]
Duration: [15s, 30s, 60s]

Script format:
1. Hook (first 1-3 seconds)
   - Pattern interrupt
   - Bold statement or question
   - Visual movement
2. Value delivery (middle)
   - Key point/entertainment
   - Fast-paced
   - Stay on topic
3. CTA/payoff (last 2-3 seconds)
   - Clear call to action
   - Loop-worthy ending

For each script include:
- Word-for-word script
- Visual direction (gestures, text overlays)
- Sound/music suggestions
- Hashtag recommendations
- Best posting time

Generate 3 scripts:
- Trending audio concept
- Voiceover/narration format
- On-screen text only`,
    description: 'Create scroll-stopping TikTok scripts optimized for virality',
    category: 'video-prompts',
    tags: ['tiktok', 'short-form', 'viral', 'content-creation'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-018',
    rating: 4.5,
    savedCount: 1678,
    createdAt: daysAgo(11),
    updatedAt: daysAgo(9),
  },

  // Additional prompts to reach 50+
  {
    id: 'prompt-039',
    title: 'API Error Handler',
    content: `You are a backend reliability engineer. Help design robust error handling for an API.

API type: [REST, GraphQL, gRPC]
Language: [your language]
Error scenarios: [list known edge cases]

Deliverables:
1. Error Classification
   - Client errors (4xx)
   - Server errors (5xx)
   - Business logic errors
   - Rate limiting errors
2. Error Response Format
   - JSON structure
   - Error codes
   - Human-readable messages
   - Request ID for debugging
3. Retry Strategies
   - Exponential backoff
   - Circuit breaker pattern
   - Timeout handling
4. Logging Strategy
   - What to log
   - Log levels
   - PII handling
5. User-Facing Messages
   - Generic vs specific
   - Internationalization ready

Include:
- Retry middleware code
- Error monitoring integration
- Incident response playbook`,
    description: 'Design comprehensive error handling for production APIs',
    category: 'programming',
    tags: ['api', 'error-handling', 'reliability', 'backend'],
    targetModels: ['chatgpt', 'claude', 'cursor'],
    difficulty: 'advanced',
    authorId: 'user-001',
    rating: 4.6,
    savedCount: 345,
    createdAt: daysAgo(13),
    updatedAt: daysAgo(11),
  },
  {
    id: 'prompt-040',
    title: 'Competitor Analysis Framework',
    content: `You are a competitive intelligence analyst. Design a competitor analysis.

Industry: [your industry]
Focus area: [product, pricing, marketing, technology]
Competitors: [list key competitors]

Analysis framework:
1. Company Overview
   - Size, funding, history
   - Market position
   - Key leadership
2. Product Comparison
   - Feature matrix
   - Pricing comparison
   - Unique selling points
   - Weaknesses
3. Market Strategy
   - Target segments
   - Distribution channels
   - Marketing tactics
4. Strengths & Weaknesses
   - SWOT for each competitor
   - Comparative advantages
5. Opportunities & Threats
   - Market gaps
   - Emerging competition
   - Disruption risks

Output format:
- Comparison matrix
- Strategic recommendations
- Monitoring dashboard suggestions`,
    description: 'Conduct thorough competitor analysis for strategic planning',
    category: 'business',
    tags: ['competitive-analysis', 'strategy', 'market-research'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-012',
    rating: 4.5,
    savedCount: 876,
    createdAt: daysAgo(16),
    updatedAt: daysAgo(14),
  },
  {
    id: 'prompt-041',
    title: 'Customer Support Response',
    content: `You are a customer support expert. Help craft responses to customer inquiries.

Issue type: [technical, billing, feature request, complaint]
Customer tier: [free, paid, enterprise]
Tone: [professional, friendly, empathetic]
Channel: [email, chat, social media]

For each response provide:
1. Acknowledgment
   - Validation of issue
   - Empathy statement
2. Investigation summary
   - What happened
   - Root cause if known
3. Resolution
   - Immediate fix
   - Timeline if not immediate
   - Workarounds if applicable
4. Prevention
   - What we're doing to prevent recurrence
   - Additional resources
5. Closing
   - Additional help offer
   - Thank you

Templates for:
- Common issues (FAQ responses)
- Escalation scenarios
- Follow-up sequences
- Negative feedback responses`,
    description: 'Craft professional customer support responses for any situation',
    category: 'business',
    tags: ['customer-support', 'communication', 'crs', 'templates'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-008',
    rating: 4.4,
    savedCount: 1234,
    createdAt: daysAgo(18),
    updatedAt: daysAgo(16),
  },
  {
    id: 'prompt-042',
    title: 'Product Requirements Document',
    content: `You are a product manager. Create a Product Requirements Document (PRD).

Product: [feature or product name]
Target users: [user segments]
Problem being solved: [pain points]
Success metrics: [how to measure success]

PRD structure:
1. Executive Summary
   - Problem statement
   - Proposed solution
   - Expected impact
2. User Stories
   - Primary user personas
   - Jobs to be done
   - Acceptance criteria
3. Functional Requirements
   - Must haves (P0)
   - Should haves (P1)
   - Nice to haves (P2)
4. Non-Functional Requirements
   - Performance
   - Security
   - Scalability
   - Accessibility
5. Technical Considerations
   - Dependencies
   - API requirements
   - Data models
6. Timeline & Milestones
   - Development phases
   - Launch criteria
7. Success Metrics
   - KPIs
   - Monitoring plan
8. Risks & Mitigations

Include:
- Wireframe descriptions
- Competitive comparison
- Rollout strategy`,
    description: 'Create comprehensive PRDs for product development',
    category: 'business',
    tags: ['product-management', 'prd', 'requirements', 'documentation'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-019',
    rating: 4.7,
    savedCount: 1567,
    createdAt: daysAgo(7),
    updatedAt: daysAgo(5),
  },
  {
    id: 'prompt-043',
    title: 'Email Subject Line Tester',
    content: `You are an email marketing expert. Generate and analyze subject lines.

Email purpose: [newsletter, promotion, announcement, re-engagement]
Audience: [describe subscribers]
Previous top performers: [what worked before]
Constraints: [character limit, no spam triggers]

Generate 10 subject line variations testing:
1. Length (short vs long)
2. Personalization ([Name], [Company])
3. Urgency (limited time, exclusive)
4. Curiosity (questions, teasers)
5. Benefit-focused
6. Numbers and lists
7. Emoji usage
8. Power words

For each provide:
- Subject line
- Preview text pairing
- A/B test hypothesis
- Expected open rate impact
- Spam score estimate

Analysis of why each might work:
- Psychological triggers
- Mobile vs desktop display
- Character preview optimization`,
    description: 'Generate high-performing email subject lines with analysis',
    category: 'marketing',
    tags: ['email', 'subject-lines', 'a/b-testing', 'open-rate'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-006',
    rating: 4.6,
    savedCount: 2345,
    createdAt: daysAgo(4),
    updatedAt: daysAgo(2),
  },
  {
    id: 'prompt-044',
    title: 'Grammar and Style Checker',
    content: `You are a professional editor. Review and improve this text for grammar, clarity, and style.

Text to review:
[Insert your text]

Target audience: [who will read this]
Tone goal: [formal, casual, academic, persuasive]
Constraints: [word count, reading level]

Check for:
1. Grammar errors
   - Subject-verb agreement
   - Tense consistency
   - Punctuation
   - Spelling
2. Style issues
   - Passive voice
   - Wordy phrases
   - Jargon
   - Repetition
3. Clarity
   - Sentence length
   - Readability score
   - Ambiguous phrasing
4. Tone consistency
   - Brand voice alignment
   - Audience appropriateness

Provide:
- Corrected text
- List of changes with explanations
- Suggestions for improvement
- Before/after readability score`,
    description: 'Professional editing for grammar, clarity, and style',
    category: 'writing',
    tags: ['editing', 'grammar', 'style', 'proofreading'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-009',
    rating: 4.8,
    savedCount: 3456,
    createdAt: daysAgo(1),
    updatedAt: daysAgo(0),
  },
  {
    id: 'prompt-045',
    title: 'Press Release Template',
    content: `You are a PR professional. Write a press release for [announcement].

Company: [your company]
Announcement type: [product launch, partnership, funding, hire, milestone]
Target publications: [tech, business, industry-specific]
Spokesperson: [name and title]

Press release format:
1. FOR IMMEDIATE RELEASE
2. Headline (attention-grabbing, newsworthy)
3. Dateline (City, State – Date)
4. Opening paragraph
   - Who, what, when, where, why
   - Newsworthy angle
5. Body paragraphs
   - Supporting details
   - Quotes from leadership
   - Market context
6. About [Company]
   - Boilerplate description
   - Contact information
7. Media Contact
   - Name, email, phone

Additional deliverables:
- Pitch email for journalists
- Social media announcement draft
- FAQ for media inquiries
- Key messages document`,
    description: 'Create professional press releases for media distribution',
    category: 'marketing',
    tags: ['pr', 'press-release', 'media', 'announcement'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-007',
    rating: 4.5,
    savedCount: 678,
    createdAt: daysAgo(10),
    updatedAt: daysAgo(8),
  },
  {
    id: 'prompt-046',
    title: 'SQL Query Builder',
    content: `You are a SQL expert. Help build a query for [data need].

Database: [PostgreSQL, MySQL, SQL Server, etc.]
Tables available: [list relevant tables]
Desired output: [describe what you need]
Performance concerns: [large tables, real-time, etc.]

Help me with:
1. Query logic
   - JOINs needed
   - WHERE conditions
   - GROUP BY / aggregations
   - ORDER BY
2. Performance
   - Index suggestions
   - Query optimization
   - Execution order
3. Edge cases
   - NULL handling
   - Empty results
   - Data type conversions

Provide:
- Complete SQL query
- Comments explaining each part
- Expected output columns
- Alternative formulations
- Common errors to avoid`,
    description: 'Build complex SQL queries with expert guidance',
    category: 'programming',
    tags: ['sql', 'database', 'query', 'data'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-002',
    rating: 4.7,
    savedCount: 1234,
    createdAt: daysAgo(6),
    updatedAt: daysAgo(4),
  },
  {
    id: 'prompt-047',
    title: 'Meeting Agenda Generator',
    content: `You are a meeting facilitator. Create an effective meeting agenda.

Meeting type: [team sync, planning, retrospective, decision, brainstorm]
Duration: [minutes]
Attendees: [list or describe participants]
Goal: [what success looks like]

Agenda structure:
1. Meeting Details
   - Title, date, time, location/link
   - Facilitator and note-taker
2. Pre-work
   - Required reading/review
   - Preparation needed
3. Agenda Items (with times)
   - Topic
   - Presenter
   - Time allocation
   - Decision needed or discussion
4. Discussion Guidelines
   - Ground rules
   - Decision-making process
   - Parking lot for off-topic items

Include:
- Pre-read materials (summary)
- Decision template if applicable
- Action item template
- Follow-up email draft`,
    description: 'Create structured meeting agendas for productive sessions',
    category: 'business',
    tags: ['meetings', 'facilitation', 'productivity', 'communication'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'beginner',
    authorId: 'user-004',
    rating: 4.4,
    savedCount: 1567,
    createdAt: daysAgo(12),
    updatedAt: daysAgo(10),
  },
  {
    id: 'prompt-048',
    title: 'Podcast Episode Outline',
    content: `You are a podcast producer. Create an episode outline for [show name].

Episode topic: [subject]
Guest: [if applicable]
Episode length: [minutes]
Format: [interview, solo, panel]

Outline:
1. Pre-Roll (0:00-2:00)
   - Intro music
   - Host introduction
   - Episode teaser
   - Sponsor mention #1
2. Introduction (2:00-5:00)
   - Topic context
   - Guest introduction (if applicable)
   - Why this topic matters
3. Main Content (70% of time)
   - Key questions
   - Discussion points
   - Stories/examples
   - Actionable takeaways
4. Deep Dive (10% of time)
   - Advanced insights
   - Contrarian views
   - Predictions
5. Wrap-Up (5:00)
   - Key takeaways
   - Guest promotion (if applicable)
   - Call to action
6. Post-Roll (2:00)
   - Sponsor mention #2
   - Subscribe/reminder
   - Next episode tease

Include:
- Question bank (more than needed)
- Transition phrases
- Sound design notes`,
    description: 'Create structured podcast outlines for engaging episodes',
    category: 'writing',
    tags: ['podcast', 'content', 'interview', 'audio'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-018',
    rating: 4.6,
    savedCount: 789,
    createdAt: daysAgo(14),
    updatedAt: daysAgo(12),
  },
  {
    id: 'prompt-049',
    title: 'Startup Pitch Deck Outline',
    content: `You are a pitch deck expert. Create an outline for a startup pitch deck.

Company: [describe your startup]
Stage: [idea, pre-seed, seed, series A]
Audience: [angels, VCs, strategic investors]
Deck length: [10-15 slides]

Slide structure:
1. Title Slide
   - Company name
   - One-line description
   - Contact
2. Problem (1-2 slides)
   - Pain point
   - Market inefficiency
   - Data supporting problem
3. Solution (1-2 slides)
   - Your product
   - How it solves the problem
   - Demo/screenshot
4. Market Opportunity
   - TAM/SAM/SOM
   - Growth trajectory
5. Product
   - Key features
   - Differentiation
   - Roadmap
6. Business Model
   - Revenue model
   - Unit economics
   - Pricing
7. Traction
   - Metrics
   - Milestones
   - Customers/users
8. Competition
   - Competitive landscape
   - Your advantages
9. Team
   - Founders
   - Key hires
   - Advisors
10. Ask
   - Funding amount
   - Use of funds
   - Milestones

Design notes per slide included.`,
    description: 'Create compelling investor pitch deck outlines',
    category: 'business',
    tags: ['startup', 'pitch-deck', 'fundraising', 'investors'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'advanced',
    authorId: 'user-019',
    rating: 4.8,
    savedCount: 1892,
    createdAt: daysAgo(8),
    updatedAt: daysAgo(6),
  },
  {
    id: 'prompt-050',
    title: 'Accessibility Audit Checklist',
    content: `You are an accessibility specialist. Create an audit checklist for WCAG 2.1 compliance.

Product type: [website, app, software]
Current compliance level: [unknown, A, AA, AAA]
Target compliance: [AA recommended]

Audit checklist covering:
1. Perceivable
   - Text alternatives
   - Captions and transcripts
   - Color contrast
   - Text resize
   - Audio control
2. Operable
   - Keyboard accessibility
   - Focus indicators
   - Skip navigation
   - Seizure prevention
   - Navigation clarity
3. Understandable
   - Readable content
   - Predictable behavior
   - Input assistance
   - Error identification
   - Error suggestions
4. Robust
   - Valid HTML
   - ARIA usage
   - Name, role, value
   - Status messages

For each item:
- Success criterion number
- How to test
- Quick wins vs complex fixes
- Tools to use (axe, WAVE, etc.)
- Priority ranking`,
    description: 'Conduct thorough WCAG accessibility audits',
    category: 'programming',
    tags: ['accessibility', 'wcag', 'audit', 'inclusive-design'],
    targetModels: ['chatgpt', 'claude'],
    difficulty: 'intermediate',
    authorId: 'user-003',
    rating: 4.7,
    savedCount: 567,
    createdAt: daysAgo(17),
    updatedAt: daysAgo(15),
  },
];

// Mock authors
export const mockAuthors = [
  { id: 'user-001', username: 'devmaster', name: 'Alex Chen', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-002', username: 'pythonista', name: 'Jordan Smith', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-003', username: 'codecraft', name: 'Taylor Brown', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-004', username: 'teamlead', name: 'Morgan Davis', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-005', username: 'devopspro', name: 'Casey Wilson', avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-006', username: 'marketer', name: 'Riley Johnson', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-007', username: 'socialstrategist', name: 'Jamie Lee', avatar: 'https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-008', username: 'growthhacker', name: 'Drew Martinez', avatar: 'https://images.pexels.com/photos/1559487/pexels-photo-1559487.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-009', username: 'wordsmith', name: 'Avery Thompson', avatar: 'https://images.pexels.com/photos/1181391/pexels-photo-1181391.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
  { id: 'user-010', username: 'storyteller', name: 'Sage Williams', avatar: 'https://images.pexels.com/photos/1181678/pexels-photo-1181678.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
];

// Categories with metadata
export const mockCategories: Record<Category, { name: string; description: string; icon: string }> = {
  programming: {
    name: 'Programming',
    description: 'Code generation, debugging, and development workflows for any language or framework.',
    icon: 'code',
  },
  marketing: {
    name: 'Marketing',
    description: 'Email campaigns, landing pages, ad copy, and content strategies that convert.',
    icon: 'megaphone',
  },
  writing: {
    name: 'Writing',
    description: 'Blog posts, technical docs, creative fiction, and professional content.',
    icon: 'pen',
  },
  seo: {
    name: 'SEO',
    description: 'Keyword research, on-page optimization, and content strategies for search visibility.',
    icon: 'search',
  },
  business: {
    name: 'Business',
    description: 'Strategy, planning, analysis, and operations documents for any organization.',
    icon: 'briefcase',
  },
  education: {
    name: 'Education',
    description: 'Lesson plans, study guides, curriculum design, and learning materials.',
    icon: 'graduation-cap',
  },
  research: {
    name: 'Research',
    description: 'Literature reviews, methodology design, and academic writing frameworks.',
    icon: 'flask-conical',
  },
  resume: {
    name: 'Resume & Career',
    description: 'Resumes, cover letters, and career advancement materials.',
    icon: 'file-text',
  },
  interview: {
    name: 'Interview Prep',
    description: 'Interview preparation, practice questions, and negotiation strategies.',
    icon: 'message-square',
  },
  'ai-agents': {
    name: 'AI Agents',
    description: 'System prompts, RAG design, and AI agent architectures.',
    icon: 'bot',
  },
  'image-prompts': {
    name: 'Image Prompts',
    description: 'Midjourney, DALL-E, Stable Diffusion prompts for any visual style.',
    icon: 'image',
  },
  'video-prompts': {
    name: 'Video Prompts',
    description: 'YouTube, TikTok, and video content scripts and strategies.',
    icon: 'video',
  },
};

// Filter options
export const filterOptions = {
  categories: Object.keys(mockCategories) as Category[],
  models: AI_MODELS.map(m => ({ id: m.id, name: m.name })),
  difficulties: ['beginner', 'intermediate', 'advanced'] as Difficulty[],
  sortOptions: [
    { id: 'popular', name: 'Most Popular' },
    { id: 'newest', name: 'Newest First' },
    { id: 'rating', name: 'Highest Rated' },
    { id: 'saved', name: 'Most Saved' },
  ],
};
