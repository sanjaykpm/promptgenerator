// AI Models supported by PromptGenerator
export const AI_MODELS = [
  { id: 'chatgpt', name: 'ChatGPT', provider: 'OpenAI', strengths: ['general', 'coding', 'writing'] },
  { id: 'claude', name: 'Claude', provider: 'Anthropic', strengths: ['reasoning', 'writing', 'analysis', 'coding'] },
  { id: 'gemini', name: 'Gemini', provider: 'Google', strengths: ['multimodal', 'reasoning', 'coding'] },
  { id: 'grok', name: 'Grok', provider: 'xAI', strengths: ['real-time', 'witty', 'coding'] },
  { id: 'perplexity', name: 'Perplexity', provider: 'Perplexity', strengths: ['research', 'web-search'] },
  { id: 'cursor', name: 'Cursor', provider: 'Cursor', strengths: ['coding', 'codebase-context'] },
  { id: 'copilot', name: 'GitHub Copilot', provider: 'GitHub', strengths: ['coding', 'ide-integration'] },
  { id: 'deepseek', name: 'DeepSeek', provider: 'DeepSeek', strengths: ['coding', 'reasoning'] },
  { id: 'qwen', name: 'Qwen', provider: 'Alibaba', strengths: ['multilingual', 'coding'] },
  { id: 'llama', name: 'Llama', provider: 'Meta', strengths: ['open-source', 'customizable'] },
  { id: 'mistral', name: 'Mistral', provider: 'Mistral AI', strengths: ['coding', 'efficient'] },
] as const;

export type AIModelId = typeof AI_MODELS[number]['id'];

// Use cases for prompt generation
export const USE_CASES = [
  { id: 'coding', name: 'Coding & Development', icon: 'code', fields: ['language', 'framework', 'task-type'] },
  { id: 'marketing', name: 'Marketing & Copywriting', icon: 'megaphone', fields: ['industry', 'channel', 'goal'] },
  { id: 'writing', name: 'Content Writing', icon: 'pen', fields: ['content-type', 'tone', 'audience'] },
  { id: 'seo', name: 'SEO Optimization', icon: 'search', fields: ['content-type', 'target-keywords', 'intent'] },
  { id: 'business', name: 'Business Strategy', icon: 'briefcase', fields: ['domain', 'objective', 'context'] },
  { id: 'education', name: 'Education & Learning', icon: 'graduation-cap', fields: ['subject', 'level', 'learning-style'] },
  { id: 'research', name: 'Research & Analysis', icon: 'flask-conical', fields: ['domain', 'depth', 'format'] },
  { id: 'resume', name: 'Resume & Career', icon: 'file-text', fields: ['experience-level', 'industry', 'role-type'] },
  { id: 'interview', name: 'Interview Preparation', icon: 'message-square', fields: ['role', 'company-type', 'interview-stage'] },
  { id: 'creative', name: 'Creative Writing', icon: 'sparkles', fields: ['genre', 'style', 'format'] },
  { id: 'analysis', name: 'Data Analysis', icon: 'bar-chart-2', fields: ['data-type', 'analysis-type', 'output-format'] },
  { id: 'summarization', name: 'Summarization', icon: 'scissors', fields: ['content-type', 'length', 'focus'] },
] as const;

export type UseCaseId = typeof USE_CASES[number]['id'];

// Difficulty levels
export const DIFFICULTY_LEVELS = [
  { id: 'beginner', name: 'Beginner', description: 'Simple, straightforward prompts' },
  { id: 'intermediate', name: 'Intermediate', description: 'More context and specific requirements' },
  { id: 'advanced', name: 'Advanced', description: 'Complex, multi-step prompts with constraints' },
] as const;

// Prompt templates per use case
export const PROMPT_TEMPLATES: Record<string, {
  structure: string[];
  placeholderDefaults: Record<string, string>;
  tips: string[];
}> = {
  coding: {
    structure: [
      'Role and expertise context',
      'Task description',
      'Technical requirements',
      'Output format',
      'Constraints and edge cases',
    ],
    placeholderDefaults: {
      language: 'the appropriate programming language',
      framework: 'relevant frameworks if applicable',
      taskType: 'a specific coding task',
    },
    tips: [
      'Specify the programming language and version',
      'Include input/output examples when possible',
      'Mention any performance requirements',
      'Clarify error handling expectations',
    ],
  },
  marketing: {
    structure: [
      'Brand voice and context',
      'Target audience',
      'Campaign objective',
      'Key messaging points',
      'Call-to-action',
    ],
    placeholderDefaults: {
      industry: 'your industry',
      channel: 'marketing channel',
      goal: 'marketing goal',
    },
    tips: [
      'Define your target audience clearly',
      'Specify the desired tone and voice',
      'Include your unique selling proposition',
      'Mention any compliance requirements',
    ],
  },
  writing: {
    structure: [
      'Content type and format',
      'Target audience',
      'Tone and style',
      'Key points to cover',
      'Length and structure requirements',
    ],
    placeholderDefaults: {
      contentType: 'article',
      tone: 'professional',
      audience: 'general audience',
    },
    tips: [
      'Specify the exact word count range',
      'Provide examples of the desired style',
      'List key points that must be covered',
      'Indicate the reading level target',
    ],
  },
  seo: {
    structure: [
      'Target keywords and variations',
      'Search intent',
      'Content structure',
      'Meta requirements',
      'Competitive context',
    ],
    placeholderDefaults: {
      contentType: 'blog post',
      targetKeywords: 'primary keyword',
      intent: 'informational',
    },
    tips: [
      'Include semantic keyword variations',
      'Specify word count for SEO goals',
      'Request meta title and description',
      'Ask for heading structure suggestions',
    ],
  },
  business: {
    structure: [
      'Business context',
      'Decision framework',
      'Required analysis',
      'Output format',
      'Stakeholder considerations',
    ],
    placeholderDefaults: {
      domain: 'business area',
      objective: 'strategic goal',
      context: 'relevant context',
    },
    tips: [
      'Provide relevant business metrics',
      'Specify the decision-maker audience',
      'Include timeline constraints',
      'Request pros/cons where applicable',
    ],
  },
  education: {
    structure: [
      'Learning objectives',
      'Target audience level',
      'Teaching approach',
      'Assessment criteria',
      'Resource requirements',
    ],
    placeholderDefaults: {
      subject: 'subject area',
      level: 'intermediate',
      learningStyle: 'visual',
    },
    tips: [
      'Define clear learning outcomes',
      'Specify prerequisite knowledge',
      'Request different difficulty levels',
      'Include practical exercises',
    ],
  },
  research: {
    structure: [
      'Research question',
      'Methodology preference',
      'Source requirements',
      'Analysis depth',
      'Citation format',
    ],
    placeholderDefaults: {
      domain: 'research domain',
      depth: 'comprehensive',
      format: 'structured report',
    },
    tips: [
      'Specify source credibility requirements',
      'Request fact-checking steps',
      'Indicate if recent sources matter',
      'Clarify the depth of analysis needed',
    ],
  },
  resume: {
    structure: [
      'Professional summary focus',
      'Key achievements',
      'Skills matrix',
      'Format preferences',
      'Industry keywords',
    ],
    placeholderDefaults: {
      experienceLevel: 'mid-level',
      industry: 'technology',
      roleType: 'individual contributor',
    },
    tips: [
      'Quantify achievements where possible',
      'Include ATS-friendly keywords',
      'Specify the resume format style',
      'Mention must-include sections',
    ],
  },
  interview: {
    structure: [
      'Role context',
      'Question types',
      'Experience level',
      'Company context',
      'STAR framework',
    ],
    placeholderDefaults: {
      role: 'target position',
      companyType: 'company type',
      interviewStage: 'behavioral',
    },
    tips: [
      'Request questions by category',
      'Ask for follow-up questions',
      'Include company-specific research',
      'Practice with the STAR method',
    ],
  },
  creative: {
    structure: [
      'Creative direction',
      'Genre conventions',
      'Character/setting details',
      'Style requirements',
      'Format specifications',
    ],
    placeholderDefaults: {
      genre: 'literary fiction',
      style: 'descriptive',
      format: 'short story',
    },
    tips: [
      'Provide genre constraints',
      'Specify point of view',
      'Include theme exploration',
      'Request specific literary devices',
    ],
  },
  analysis: {
    structure: [
      'Data context',
      'Analysis type',
      'Visualization needs',
      'Insight requirements',
      'Output format',
    ],
    placeholderDefaults: {
      dataType: 'structured data',
      analysisType: 'exploratory',
      outputFormat: 'summary with insights',
    },
    tips: [
      'Specify the data format',
      'Request specific metrics',
      'Include visualization suggestions',
      'Ask for actionable recommendations',
    ],
  },
  summarization: {
    structure: [
      'Content context',
      'Summary length',
      'Key points focus',
      'Audience level',
      'Format requirements',
    ],
    placeholderDefaults: {
      contentType: 'article',
      length: 'medium',
      focus: 'main points',
    },
    tips: [
      'Specify the target word count',
      'Indicate which points to emphasize',
      'Request bullet points if preferred',
      'Mention the summary purpose',
    ],
  },
};

// Improvement types for optimizer
export const IMPROVEMENT_CATEGORIES = [
  { id: 'specificity', name: 'Specificity', description: 'Added concrete details and parameters' },
  { id: 'context', name: 'Context', description: 'Enhanced background information' },
  { id: 'output-format', name: 'Output Format', description: 'Specified desired output structure' },
  { id: 'constraints', name: 'Constraints', description: 'Added boundaries and limitations' },
  { id: 'examples', name: 'Examples', description: 'Included example inputs/outputs' },
  { id: 'role-definition', name: 'Role Definition', description: 'Defined expertise and perspective' },
] as const;
