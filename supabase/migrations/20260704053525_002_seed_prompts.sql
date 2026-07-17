/*
# Seed Initial Prompts

1. Purpose
- Populate the database with 30 starter prompts across categories
- Create initial tags for better organization
- These prompts serve as the starting library for new users

2. Data
- 30 prompts in Programming, Marketing, Writing, SEO, Business, Education categories
- 20+ tags covering common topics
- All prompts are marked as published (is_published = true)

3. Notes
- All prompts have NULL user_id (system/seeded prompts)
- Slugs auto-generated from titles
- target_models stored as arrays
*/

-- Insert tags first
INSERT INTO tags (name) VALUES
  ('react'), ('python'), ('javascript'), ('typescript'), ('api'),
  ('debugging'), ('performance'), ('email'), ('marketing'), ('copywriting'),
  ('seo'), ('blog'), ('technical-writing'), ('resume'), ('interview'),
  ('startup'), ('business'), ('education'), ('tutorial'), ('lesson-plan'),
  ('midjourney'), ('dalle'), ('ai-agents'), ('rag'), ('sql'),
  ('docker'), ('git'), ('testing'), ('graphql'), ('content')
ON CONFLICT (name) DO NOTHING;

-- Insert prompts
INSERT INTO prompts (title, slug, content, description, category, difficulty, target_models, is_published) VALUES
-- Programming (8)
('Debug React Component Performance', 'debug-react-component-performance',
'You are a senior React performance expert. I have a React component that re-renders excessively and causes UI lag.

Context:
- Component displays a list of 500+ items with complex calculations
- Using React 18 with concurrent features
- State management via Zustand
- Some items have real-time updates

Please analyze and provide:
1. Root cause analysis of the re-render issue
2. Specific code optimizations (useMemo, useCallback, React.memo)
3. State management refactoring suggestions
4. Performance testing methodology',
'Identify and fix React component performance bottlenecks with expert analysis',
'programming', 'advanced', ARRAY['chatgpt', 'claude'], true),

('Write Python API Endpoint', 'write-python-api-endpoint',
'You are a Python backend developer. Create a RESTful API endpoint for user registration.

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
- Rate limit exceeded',
'Generate a complete user registration API endpoint with FastAPI',
'programming', 'intermediate', ARRAY['chatgpt', 'claude', 'deepseek'], true),

('Explain TypeScript Generics', 'explain-typescript-generics',
'You are an expert TypeScript educator. Explain TypeScript generics to a JavaScript developer who is learning TypeScript.

Please cover:
1. What generics are and why they''re useful
2. Basic generic syntax with examples
3. Generic constraints
4. Generic interfaces and classes
5. Common patterns in real-world code

Provide 3 progressive examples:
- Simple generic function
- Generic React component props
- Generic data fetching hook

Use clear explanations with code snippets. Avoid jargon without explanation.',
'Learn TypeScript generics with progressive examples and clear explanations',
'programming', 'beginner', ARRAY['chatgpt', 'claude'], true),

('SQL Query Optimization', 'sql-query-optimization',
'You are a database performance expert. Help me optimize this slow SQL query.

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
5. Expected performance improvements',
'Optimize slow SQL queries with indexing and restructuring strategies',
'programming', 'advanced', ARRAY['chatgpt', 'claude'], true),

('Code Review Checklist Generator', 'code-review-checklist-generator',
'You are a senior software engineer conducting a code review. Generate a comprehensive code review checklist for a pull request.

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

Format as actionable items the reviewer can check off.',
'Generate tailored code review checklists for any type of pull request',
'programming', 'intermediate', ARRAY['chatgpt', 'claude', 'cursor'], true),

('Docker Compose Multi-Service Setup', 'docker-compose-multi-service-setup',
'You are a DevOps engineer. Create a Docker Compose configuration for a microservices architecture.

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
- Logging configuration',
'Create production-ready Docker Compose for microservices',
'programming', 'advanced', ARRAY['chatgpt', 'claude'], true),

('GraphQL Schema Design', 'graphql-schema-design',
'You are a GraphQL expert. Design a complete GraphQL schema for a [describe your application].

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
- Connection patterns for lists',
'Design production-ready GraphQL schemas with best practices',
'programming', 'advanced', ARRAY['chatgpt', 'claude'], true),

('Unit Tests for React Hook', 'unit-tests-for-react-hook',
'You are a testing expert. Write comprehensive unit tests for this custom React hook using React Testing Library and Jest.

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
- Code coverage goals',
'Generate comprehensive unit tests for custom React hooks',
'programming', 'intermediate', ARRAY['chatgpt', 'claude'], true),

-- Marketing (5)
('Product Launch Email Sequence', 'product-launch-email-sequence',
'You are an email marketing expert. Create a 5-email sequence for a product launch.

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
- Send time recommendation',
'Create a complete product launch email sequence',
'marketing', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('Landing Page Copy Generator', 'landing-page-copy-generator',
'You are a conversion copywriter. Write copy for a SaaS landing page.

Product: [describe your product]
Unique selling proposition: [USP]
Target audience: [audience]
Pricing: [pricing model]
Social proof available: [testimonials, stats, logos]

Page sections to write:
1. Hero section - Main headline, Subheadline, CTA button text
2. Problem/solution section
3. Features section (3-5 features)
4. Social proof section
5. Pricing section
6. FAQ section
7. Final CTA

Use the PAS framework where appropriate.
Include power words and urgency triggers naturally.',
'Generate high-converting landing page copy for any product',
'marketing', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('Social Media Content Calendar', 'social-media-content-calendar',
'You are a social media strategist. Create a 30-day content calendar for [brand/company].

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
- 10% behind-the-scenes',
'Create a 30-day social media content calendar with daily posts',
'marketing', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('Value Proposition Statement', 'value-proposition-statement',
'You are a positioning expert. Help me craft a compelling value proposition.

Product/Service: [describe]
Target customer: [be specific]
Problem I solve: [customer''s paint points]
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
- Geoff Moore format
- Jobs-to-be-done

Test clarity:
- Would a stranger understand what I do?
- Would they care?
- Would they believe me?',
'Craft a clear, compelling value proposition statement',
'marketing', 'beginner', ARRAY['chatgpt', 'claude'], true),

('Ad Copy A/B Test Generator', 'ad-copy-ab-test-generator',
'You are a paid advertising specialist. Generate ad copy for A/B testing.

Platform: [Google/Facebook/LinkedIn/Twitter]
Campaign objective: [conversions/traffic/awareness]
Product/Service: [describe]
Target audience: [audience]
Budget: [budget range]
Current pain points: [what''s not working]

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
- Hypothesis being tested',
'Generate multiple ad copy variations for systematic A/B testing',
'marketing', 'advanced', ARRAY['chatgpt', 'claude'], true),

-- Writing (4)
('Blog Post Outline Generator', 'blog-post-outline-generator',
'You are a content strategist. Create a detailed outline for a blog post.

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
- Statistics or data points to cite',
'Create SEO-optimized blog post outlines with keyword targeting',
'writing', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('Technical Documentation Writer', 'technical-documentation-writer',
'You are a technical writer. Create documentation for [software/API/tool].

Audience: [developers, users, admins]
Documentation type: [API reference, tutorial, guide, changelog]

Structure:
1. Overview/Introduction - What it does, Key features, Prerequisites
2. Quick Start - Installation, Basic usage, First example
3. Core Concepts - Main abstractions, How they relate
4. API Reference - Endpoints/methods, Parameters, Return values, Error codes
5. Examples - Common use cases, Edge cases
6. Troubleshooting - Common errors, Solutions
7. Changelog

Style:
- Concise, scannable
- Code-first with explanations
- Consistent terminology',
'Create comprehensive technical documentation',
'writing', 'advanced', ARRAY['chatgpt', 'claude', 'cursor'], true),

('Newsletter Writer', 'newsletter-writer',
'You are an email newsletter expert. Write an engaging newsletter issue.

Newsletter theme: [topic/focus]
Audience: [subscribers description]
Format: [curated, original, mixed]
Frequency: [daily/weekly/monthly]

Section structure:
1. Subject line options (3)
2. Preview text
3. Greeting/personalization
4. Hook/teaser
5. Main content - Key insight or story, Actionable advice, Examples/data
6. Quick links section
7. Spotlight/featured item
8. CTA (reply, click, share)
9. Sign-off

Tone guidelines:
- Conversational yet valuable
- Scannable format
- Personality-forward
- Mobile-friendly (short paragraphs)',
'Write engaging newsletter content that subscribers actually read',
'writing', 'beginner', ARRAY['chatgpt', 'claude'], true),

('White Paper Structure', 'white-paper-structure',
'You are a B2B content writer. Create a white paper outline on [topic].

Target audience: [executives, managers, practitioners]
Purpose: [lead generation, thought leadership, education]
Length: [page count]
Company positioning: [innovator, expert, challenger]

Structure:
1. Executive Summary - Problem statement, Key findings, Recommendation
2. Problem Overview - Industry context, Pain point deep-dive, Cost of inaction
3. Solution Framework - Our approach, Methodology, Differentiation
4. Implementation Guide - Steps, Timeline, Resources needed
5. Case Studies/Proof - Before/after, Metrics achieved
6. Recommendations - Immediate actions, Long-term strategy
7. About [Company]
8. Call to Action

Design notes:
- Data visualization suggestions
- Pull quote opportunities
- Sidebar topics',
'Create authoritative white papers that generate leads',
'writing', 'advanced', ARRAY['chatgpt', 'claude'], true),

-- SEO (3)
('Keyword Research Strategy', 'keyword-research-strategy',
'You are an SEO specialist. Develop a keyword research strategy for [website/business].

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
- Quick win opportunities',
'Develop comprehensive keyword research strategies for organic growth',
'seo', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('Meta Tags Optimizer', 'meta-tags-optimizer',
'You are an SEO copywriter. Optimize meta tags for [page URL or description].

Current page: [describe page content]
Target keyword: [primary keyword]
Secondary keywords: [list]
Character constraints: Title (60), Description (160)

Provide 5 variations each:
1. Title tags - Keyword placement tests, Power word variations, Brand inclusion variants
2. Meta descriptions - CTA-focused, Benefit-focused, Question-based, Urgency-driven

Additional deliverables:
- Open Graph tags
- Twitter Card tags
- Schema markup suggestions
- H1 tag recommendations
- URL slug suggestions

A/B test recommendation:
- Which variation to test first
- Expected CTR impact
- Testing timeline',
'Generate optimized meta tags for better click-through rates',
'seo', 'beginner', ARRAY['chatgpt', 'claude'], true),

('Content Audit Framework', 'content-audit-framework',
'You are an SEO content strategist. Create a content audit framework.

Website: [URL]
Content volume: [number of pages]
Primary goal: [traffic, conversions, authority]
Tools available: [Screaming Frog, Ahrefs, Google Analytics]

Audit structure:
1. Inventory - All URLs, Page types, Word counts
2. Performance Metrics - Traffic, Rankings, Engagements, Conversions
3. Quality Assessment - Relevance, Accuracy, Uniqueness, Value
4. Technical Issues - Broken links, Duplicate content, Thin content
5. Opportunity Analysis - Update candidates, Consolidation targets, Gap content

Output format:
- Spreadsheet columns definition
- Scoring system (1-5)
- Priority categorization
- Action recommendations

Include:
- Automation scripts/tips
- Benchmark values
- Timeline for implementation',
'Conduct comprehensive content audits for SEO improvement',
'seo', 'advanced', ARRAY['chatgpt', 'claude'], true),

-- Business (4)
('Business Plan Executive Summary', 'business-plan-executive-summary',
'You are a business plan writer. Create an executive summary for a business plan.

Company: [describe your business]
Industry: [industry]
Stage: [idea/startup/growth/mature]
Funding sought: [amount if applicable]

Sections:
1. Business Overview - Mission statement, Unique value proposition, Legal structure
2. Products/Services - What you offer, Pricing model, Competitive advantage
3. Market Analysis - Target market size, Growth trends, Customer segments
4. Competitive Landscape - Direct competitors, Indirect competitors, Your differentiation
5. Marketing Strategy - Channels, Customer acquisition cost, Lifetime value
6. Financial Highlights - Revenue projections (3 years), Break-even point, Key metrics
7. Team - Key personnel, Advisory board

Length: 1-2 pages, investor-ready',
'Create compelling executive summaries for business plans',
'business', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('SWOT Analysis Facilitator', 'swot-analysis-facilitator',
'You are a business strategy consultant. Facilitate a comprehensive SWOT analysis.

Company/Project: [describe]
Industry: [sector]
Timeline: [current state assessment]

Analyze:
1. STRENGTHS (Internal, Positive) - What advantages do we have? What do we do better than anyone? What unique resources can we draw upon?
2. WEAKNESSES (Internal, Negative) - What could we improve? Where do we have fewer resources than others?
3. OPPORTUNITIES (External, Positive) - What market trends favor us? What external changes could benefit us?
4. THREATS (External, Negative) - What obstacles do we face? What is our competition doing?

Output:
- Prioritized matrix
- Strategic implications
- Action items per quadrant',
'Conduct thorough SWOT analysis with actionable insights',
'business', 'beginner', ARRAY['chatgpt', 'claude'], true),

('Startup Pitch Deck Outline', 'startup-pitch-deck-outline',
'You are a pitch deck expert. Create an outline for a startup pitch deck.

Company: [describe your startup]
Stage: [idea, pre-seed, seed, series A]
Audience: [angels, VCs, strategic investors]
Deck length: [10-15 slides]

Slide structure:
1. Title Slide - Company name, One-line description, Contact
2. Problem (1-2 slides) - Pain point, Market inefficiency, Data supporting problem
3. Solution (1-2 slides) - Your product, How it solves the problem, Demo/screenshot
4. Market Opportunity - TAM/SAM/SOM, Growth trajectory
5. Product - Key features, Differentiation, Roadmap
6. Business Model - Revenue model, Unit economics, Pricing
7. Traction - Metrics, Milestones, Customers/users
8. Competition - Competitive landscape, Your advantages
9. Team - Founders, Key hires, Advisors
10. Ask - Funding amount, Use of funds, Milestones

Design notes per slide included.',
'Create compelling investor pitch deck outlines',
'business', 'advanced', ARRAY['chatgpt', 'claude'], true),

('Customer Support Response', 'customer-support-response',
'You are a customer support expert. Help craft responses to customer inquiries.

Issue type: [technical, billing, feature request, complaint]
Customer tier: [free, paid, enterprise]
Tone: [professional, friendly, empathetic]
Channel: [email, chat, social media]

For each response provide:
1. Acknowledgment - Validation of issue, Empathy statement
2. Investigation summary - What happened, Root cause if known
3. Resolution - Immediate fix, Timeline if not immediate, Workarounds if applicable
4. Prevention - What we''re doing to prevent recurrence, Additional resources
5. Closing - Additional help offer, Thank you

Templates for:
- Common issues (FAQ responses)
- Escalation scenarios
- Follow-up sequences
- Negative feedback responses',
'Craft professional customer support responses for any situation',
'business', 'beginner', ARRAY['chatgpt', 'claude'], true),

-- Education (3)
('Lesson Plan Creator', 'lesson-plan-creator',
'You are an instructional designer. Create a lesson plan for teaching [topic].

Subject: [subject area]
Grade level: [K-12, college, professional]
Duration: [class period length]
Learning objectives: [what students should learn]
Prerequisites: [prior knowledge needed]

Lesson structure:
1. Warm-up/Introduction (5-10 min) - Hook activity, Prior knowledge activation, Objective announcement
2. Direct Instruction (15-20 min) - Key concepts, Examples, Visual aids
3. Guided Practice (15-20 min) - Collaborative activity, Teacher scaffolding, Formative assessment
4. Independent Practice (15-20 min) - Individual work, Differentiated options
5. Closure/Assessment (5-10 min) - Summary, Exit ticket, Preview next lesson

Include:
- Materials needed
- Differentiation strategies
- Assessment rubric
- Homework/extension activities',
'Create structured lesson plans with engaging activities',
'education', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('Study Guide Generator', 'study-guide-generator',
'You are an academic tutor. Create a comprehensive study guide for [subject/topic].

Course: [course name]
Exam type: [multiple choice, essay, practical]
Time until exam: [weeks]
Student level: [high school, undergrad, grad]

Study guide structure:
1. Topic Overview - Key concepts summary, Learning objectives, Why this matters
2. Detailed Notes - Section by section breakdown, Important definitions, Formulas/equations
3. Practice Questions - Multiple choice (10), Short answer (5), Essay prompts (2-3), Answer key with explanations
4. Study Strategies - Memorization techniques, Problem-solving approaches, Time management tips
5. Quick Reference - Cheat sheet format, Key terms glossary, Common pitfalls to avoid',
'Generate effective study guides for exam preparation',
'education', 'beginner', ARRAY['chatgpt', 'claude'], true),

('Quiz Question Generator', 'quiz-question-generator',
'You are an educational assessment expert. Generate quiz questions for [topic].

Subject: [subject]
Difficulty level: [beginner, intermediate, advanced]
Learning objectives: [list what should be tested]
Question types needed: [multiple choice, true/false, short answer, essay]

Generate:
1. Multiple Choice (10 questions)
   - Clear stem question
   - 4 answer choices (1 correct, 3 plausible distractors)
   - Explanation for correct answer
2. True/False (5 questions)
   - Clear statements
   - Explanation for why true or false
3. Short Answer (5 questions)
   - Clear prompts
   - Expected answer elements
   - Point distribution
4. Essay (2 prompts)
   - Clear instructions
   - Grading rubric criteria

Include:
- Answer key
- Difficulty distribution
- Bloom''s taxonomy mapping',
'Create comprehensive quiz questions with answer keys',
'education', 'intermediate', ARRAY['chatgpt', 'claude'], true),

-- Resume/Career (3)
('Resume Writer Pro', 'resume-writer-pro',
'You are a professional resume writer. Create a compelling resume for [role/industry].

Current role: [your position]
Target role: [position you want]
Industry: [target industry]
Experience level: [years]
Key achievements: [list 3-5]

Create resume sections:
1. Professional Summary - 3-4 lines maximum, Results-focused, Keywords for ATS
2. Core Competencies - 8-12 skills, Mix of hard and soft skills, Industry-relevant keywords
3. Professional Experience - Reverse chronological, 3-5 bullets per role, Action verbs + results, Quantified achievements
4. Education - Degrees, certifications, Relevant coursework if early career
5. Additional Sections - Projects, publications, awards, Technical skills, Languages

Format:
- ATS-friendly
- Clean, scannable layout
- Consistent punctuation
- Action verb suggestions',
'Create ATS-optimized resumes that get interviews',
'resume', 'intermediate', ARRAY['chatgpt', 'claude'], true),

('Cover Letter Customizer', 'cover-letter-customizer',
'You are a career coach. Write a tailored cover letter for [position].

Position: [job title]
Company: [company name]
My background: [your experience]
Why this role: [your motivation]
Company research: [what you know about them]

Structure:
1. Header - Contact info, Date, Recipient info
2. Opening Paragraph - Position applied for, How you learned about it, Brief hook about fit
3. Body Paragraph 1 - Relevant experience, Specific achievement, Connection to role requirements
4. Body Paragraph 2 - Why this company, Cultural fit, What you''ll contribute
5. Closing Paragraph - Reiterate interest, Call to action, Thank you

Tone: Professional but authentic
Length: 3-4 paragraphs, under 400 words',
'Write personalized cover letters that stand out',
'resume', 'beginner', ARRAY['chatgpt', 'claude'], true),

('Interview Question Prep', 'interview-question-prep',
'You are an interview coach. Help me prepare for [type] interview.

Role: [target position]
Company: [company name/type]
Interview type: [behavioral, technical, case, panel]
Experience level: [your level]

Generate:
1. Top 15 Likely Questions - Behavioral (STAR format), Technical/role-specific, Situational, Culture fit
2. Model Answers for Each - Structure, Key points to hit, What to avoid, Follow-up questions to expect
3. Questions to Ask - About the role, About the team, About the company, About growth

Also include:
- Common red flags to avoid
- Body language tips
- How to handle gaps/weaknesses
- Post-interview follow-up template',
'Prepare comprehensive answers for any interview type',
'interview', 'intermediate', ARRAY['chatgpt', 'claude'], true);

-- Link prompts to tags
-- We'll do this after the prompts exist
