import { AI_MODELS, USE_CASES, PROMPT_TEMPLATES, type AIModelId, type UseCaseId } from './constants';

// Types for the prompt engine
export interface GenerationInput {
  targetModel: AIModelId;
  useCase: UseCaseId;
  context: string;
  additionalInstructions?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  customFields?: Record<string, string>;
}

export interface GenerationOutput {
  prompt: string;
  score: PromptScore;
  suggestions: string[];
  model: string;
  useCase: string;
}

export interface PromptScore {
  overall: number;
  clarity: number;
  specificity: number;
  context: number;
  actionability: number;
}

export interface OptimizationInput {
  originalPrompt: string;
  targetModel?: AIModelId;
}

export interface OptimizationOutput {
  optimizedPrompt: string;
  improvements: Improvement[];
  scoreBefore: PromptScore;
  scoreAfter: PromptScore;
}

export interface Improvement {
  type: 'specificity' | 'context' | 'output-format' | 'constraints' | 'examples' | 'role-definition';
  description: string;
  applied: boolean;
}

// Model-specific enhancements
const MODEL_ENHANCEMENTS: Record<AIModelId, { prefix: string; suffix: string; tips: string[] }> = {
  chatgpt: {
    prefix: 'You are a helpful AI assistant.',
    suffix: 'Please provide a clear, well-structured response.',
    tips: ['Use numbered lists for complex outputs', 'Request specific formats when needed'],
  },
  claude: {
    prefix: 'I would appreciate your thoughtful analysis on the following.',
    suffix: 'Please think through this step by step.',
    tips: ['Claude excels at nuanced reasoning', 'Explicit thinking requests improve quality'],
  },
  gemini: {
    prefix: 'Please analyze the following carefully.',
    suffix: 'Provide a comprehensive response with relevant details.',
    tips: ['Gemini handles complex multi-part requests well', 'Visual descriptions enhance multimodal tasks'],
  },
  grok: {
    prefix: 'I need your perspective on this.',
    suffix: 'Feel free to be direct and witty where appropriate.',
    tips: ['Grok can access real-time information', 'Encourage direct, unstuffy responses'],
  },
  perplexity: {
    prefix: 'Research and provide information on the following.',
    suffix: 'Include citations where relevant.',
    tips: ['Perplexity excels at research tasks', 'Request sources for verification'],
  },
  cursor: {
    prefix: 'As an expert developer,',
    suffix: 'Consider best practices, edge cases, and performance.',
    tips: ['Cursor has codebase context', 'Reference existing patterns'],
  },
  copilot: {
    prefix: '// Task:',
    suffix: '// Consider TypeScript best practices',
    tips: ['Inline comments guide Copilot well', 'Specify language explicitly'],
  },
  deepseek: {
    prefix: 'You are an expert programmer.',
    suffix: 'Provide clean, efficient code with explanations.',
    tips: ['DeepSeek excels at code generation', 'Request algorithmic explanations'],
  },
  qwen: {
    prefix: '请仔细分析以下内容。', // Start with Chinese for multilingual context
    suffix: 'Provide a detailed response in the appropriate language.',
    tips: ['Qwen handles multiple languages well', 'Specify output language preference'],
  },
  llama: {
    prefix: 'You are a helpful, harmless, and honest AI assistant.',
    suffix: 'Be thorough but concise in your response.',
    tips: ['Keep instructions clear and direct', 'Few-shot examples help significantly'],
  },
  mistral: {
    prefix: 'You are an expert in your field.',
    suffix: 'Provide efficient, accurate output.',
    tips: ['Mistral excels at coding tasks', 'Efficient prompts work best'],
  },
};

// Use case specific prompt templates
const USE_CASE_PROMPTS: Record<UseCaseId, (input: GenerationInput) => string> = {
  coding: (input) => {
    const lang = input.customFields?.language || 'the appropriate language';
    const framework = input.customFields?.framework || '';
    const taskType = input.customFields?.taskType || 'coding task';

    return `${input.context}

Technical requirements:
- Language: ${lang}
${framework ? `- Framework/Library: ${framework}` : ''}
- Task: ${taskType}

Please provide:
1. Clean, well-commented code
2. Explanation of your approach
3. Any necessary error handling
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  marketing: (input) => {
    const industry = input.customFields?.industry || 'general';
    const channel = input.customFields?.channel || 'digital';
    const goal = input.customFields?.goal || 'engagement';

    return `Create marketing copy for the following:

Industry: ${industry}
Channel: ${channel}
Goal: ${goal}

Context:
${input.context}

Please include:
1. Compelling headline/hook
2. Key messaging that resonates with the target audience
3. Clear call-to-action
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  writing: (input) => {
    const contentType = input.customFields?.contentType || 'article';
    const tone = input.customFields?.tone || 'professional';
    const audience = input.customFields?.audience || 'general audience';

    return `Write ${contentType} content with the following specifications:

Tone: ${tone}
Target audience: ${audience}

Topic/Context:
${input.context}

Requirements:
1. Engaging opening that hooks the reader
2. Well-structured body with clear transitions
3. Strong conclusion
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  seo: (input) => {
    const keywords = input.customFields?.targetKeywords || input.context.split(' ').slice(0, 3).join(', ');
    const contentType = input.customFields?.contentType || 'blog post';
    const intent = input.customFields?.intent || 'informational';

    return `Create SEO-optimized content:

Target keywords: ${keywords}
Content type: ${contentType}
Search intent: ${intent}

Topic:
${input.context}

Please include:
1. SEO-optimized title (50-60 characters)
2. Meta description (150-160 characters)
3. Proper heading structure (H1, H2, H3)
4. Naturally integrated keywords
5. Internal linking suggestions
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  business: (input) => {
    const domain = input.customFields?.domain || 'general business';
    const objective = input.customFields?.objective || 'analysis';

    return `Provide business analysis/recommendations:

Domain: ${domain}
Objective: ${objective}

Context:
${input.context}

Please include:
1. Executive summary
2. Key findings/analysis
3. Actionable recommendations
4. Risk considerations
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  education: (input) => {
    const subject = input.customFields?.subject || 'general';
    const level = input.customFields?.level || 'intermediate';

    return `Create educational content:

Subject: ${subject}
Level: ${level}

Topic:
${input.context}

Please include:
1. Clear learning objectives
2. Step-by-step explanation with examples
3. Practice exercises or questions
4. Summary of key concepts
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  research: (input) => {
    const domain = input.customFields?.domain || 'general';
    const depth = input.customFields?.depth || 'comprehensive';

    return `Conduct research on the following:

Domain: ${domain}
Depth: ${depth}

Research question/topic:
${input.context}

Please provide:
1. Key findings with context
2. Different perspectives or approaches
3. Supporting evidence or sources
4. Conclusions and implications
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  resume: (input) => {
    const experienceLevel = input.customFields?.experienceLevel || 'mid-level';
    const industry = input.customFields?.industry || 'technology';

    return `Help with resume/career content:

Experience level: ${experienceLevel}
Industry: ${industry}

Context:
${input.context}

Please include:
1. Professional summary suggestions
2. Key achievements with metrics
3. Relevant skills and keywords
4. ATS-friendly formatting tips
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  interview: (input) => {
    const role = input.customFields?.role || 'general position';
    const stage = input.customFields?.interviewStage || 'behavioral';

    return `Prepare interview content:

Target role: ${role}
Interview stage: ${stage}

Context:
${input.context}

Please provide:
1. Common interview questions for this role
2. Model answers using the STAR method
3. Follow-up questions to expect
4. Tips for this interview stage
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  creative: (input) => {
    const genre = input.customFields?.genre || 'literary';
    const style = input.customFields?.style || 'descriptive';

    return `Create creative writing content:

Genre: ${genre}
Style: ${style}

Prompt/Inspiration:
${input.context}

Please include:
1. Engaging narrative voice
2. Vivid imagery and sensory details
3. Well-developed characters or concepts
4. Strong narrative structure
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  analysis: (input) => {
    const dataType = input.customFields?.dataType || 'general';
    const analysisType = input.customFields?.analysisType || 'exploratory';

    return `Perform data analysis:

Data type: ${dataType}
Analysis type: ${analysisType}

Context:
${input.context}

Please provide:
1. Key patterns and trends
2. Statistical insights (if applicable)
3. Visualizations to consider
4. Actionable recommendations
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },

  summarization: (input) => {
    const length = input.customFields?.length || 'medium';
    const focus = input.customFields?.focus || 'main points';

    return `Summarize the following:

Summary length: ${length}
Focus areas: ${focus}

Content:
${input.context}

Requirements:
1. Capture the most important points
2. Maintain accuracy and context
3. Use clear, concise language
${input.additionalInstructions ? `\nAdditional notes: ${input.additionalInstructions}` : ''}`;
  },
};

/**
 * Generate a structured prompt based on input parameters.
 *
 * TODO: Replace this template-based generation with a real LLM API call.
 * The function signature and return type should remain the same.
 * Simply replace the generation logic with an API call to Claude, ChatGPT, etc.
 */
export function generatePrompt(input: GenerationInput): GenerationOutput {
  const model = AI_MODELS.find(m => m.id === input.targetModel);
  const useCase = USE_CASES.find(u => u.id === input.useCase);
  const template = PROMPT_TEMPLATES[input.useCase];
  const modelEnhancement = MODEL_ENHANCEMENTS[input.targetModel];

  // Build the prompt using templates
  const useCaseSection = USE_CASE_PROMPTS[input.useCase](input);

  // Add difficulty-based enhancements
  let difficultyEnhancement = '';
  if (input.difficulty === 'intermediate') {
    difficultyEnhancement = '\n\nAdditional requirements:\n- Include examples to illustrate points\n- Consider edge cases\n- Provide alternatives where applicable';
  } else if (input.difficulty === 'advanced') {
    difficultyEnhancement = '\n\nAdvanced requirements:\n- Provide multiple approaches/methods\n- Include detailed analysis of trade-offs\n- Consider long-term implications\n- Address potential challenges and mitigation strategies';
  }

  // Construct full prompt
  const fullPrompt = `${modelEnhancement.prefix}\n\n${useCaseSection}${difficultyEnhancement}\n\n${modelEnhancement.suffix}`;

  // Calculate prompt score based on input completeness
  const score = calculatePromptScore(input, fullPrompt);

  // Generate suggestions for improvement
  const suggestions = generateSuggestions(input, template?.tips || []);

  return {
    prompt: fullPrompt.trim(),
    score,
    suggestions,
    model: model?.name || input.targetModel,
    useCase: useCase?.name || input.useCase,
  };
}

/**
 * Optimize an existing prompt by analyzing weaknesses and improving it.
 *
 * TODO: Replace this rule-based optimization with a real LLM API call.
 * The function signature and return type should remain the same.
 */
export function optimizePrompt(input: OptimizationInput): OptimizationOutput {
  const originalScore = analyzePrompt(input.originalPrompt);
  const improvements: Improvement[] = [];
  let optimizedPrompt = input.originalPrompt;

  // Check for missing role definition
  if (!hasRoleDefinition(input.originalPrompt)) {
    const roleEnhancement = input.targetModel
      ? MODEL_ENHANCEMENTS[input.targetModel].prefix
      : 'You are an expert in this field.';

    optimizedPrompt = `${roleEnhancement}\n\n${optimizedPrompt}`;
    improvements.push({
      type: 'role-definition',
      description: 'Added expert role context at the beginning',
      applied: true,
    });
  }

  // Check for missing output format
  if (!hasOutputFormat(input.originalPrompt)) {
    optimizedPrompt = `${optimizedPrompt}\n\nPlease structure your response clearly with:\n1. Main points or findings\n2. Supporting details\n3. Summary or conclusion`;
    improvements.push({
      type: 'output-format',
      description: 'Added clear output structure requirements',
      applied: true,
    });
  }

  // Check for vague language
  if (hasVagueLanguage(input.originalPrompt)) {
    optimizedPrompt = replaceVagueTerms(optimizedPrompt);
    improvements.push({
      type: 'specificity',
      description: 'Replaced vague terms with specific requirements',
      applied: true,
    });
  }

  // Check for missing context
  if (!hasContext(input.originalPrompt)) {
    optimizedPrompt = `Context and background information will help provide better results.\n\n${optimizedPrompt}`;
    improvements.push({
      type: 'context',
      description: 'Added context placeholder for background information',
      applied: true,
    });
  }

  // Check for missing constraints
  if (!hasConstraints(input.originalPrompt)) {
    optimizedPrompt = `${optimizedPrompt}\n\nConstraints:\n- Be accurate and factual\n- Stay focused on the topic\n- Provide actionable information`;
    improvements.push({
      type: 'constraints',
      description: 'Added boundary constraints for focused output',
      applied: true,
    });
  }

  // Check for missing examples
  if (!hasExamples(input.originalPrompt) && input.originalPrompt.length > 200) {
    improvements.push({
      type: 'examples',
      description: 'Consider adding examples to clarify expected output (not auto-added to avoid assumptions)',
      applied: false,
    });
  }

  const scoreAfter = analyzePrompt(optimizedPrompt);

  return {
    optimizedPrompt: optimizedPrompt.trim(),
    improvements,
    scoreBefore: originalScore,
    scoreAfter,
  };
}

// Helper functions for prompt analysis
function calculatePromptScore(input: GenerationInput, prompt: string): PromptScore {
  const hasContext = input.context.length > 20;
  const hasInstructions = (input.additionalInstructions?.length || 0) > 10;
  const hasCustomFields = Object.keys(input.customFields || {}).length > 0;

  const clarity = prompt.length > 100 ? 85 : prompt.length > 50 ? 70 : 55;
  const specificity = hasCustomFields ? 90 : hasContext ? 80 : 60;
  const context = hasContext && hasInstructions ? 95 : hasContext ? 80 : 50;
  const actionability = prompt.includes('Please') || prompt.includes('Provide') ? 85 : 70;

  const overall = Math.round((clarity + specificity + context + actionability) / 4);

  return { overall, clarity, specificity, context, actionability };
}

function analyzePrompt(prompt: string): PromptScore {
  const words = prompt.split(/\s+/).length;
  const sentences = prompt.split(/[.!?]+/).length;

  const clarity = words > 30 && words < 500 ? 85 : words > 20 ? 70 : 50;
  const specificity = countSpecificIndicators(prompt);
  const context = hasContext(prompt) ? 90 : 40;
  const actionability = hasOutputFormat(prompt) ? 90 : hasCallToAction(prompt) ? 75 : 50;

  const overall = Math.round((clarity + specificity + context + actionability) / 4);

  return { overall, clarity, specificity, context, actionability };
}

function countSpecificIndicators(prompt: string): number {
  const indicators = [
    'number',
    'list',
    'step',
    'example',
    'format',
    'include',
    'specific',
    'exactly',
    'must',
    'should',
    'following',
  ];

  let count = 0;
  indicators.forEach(ind => {
    if (prompt.toLowerCase().includes(ind)) count++;
  });

  return Math.min(95, 40 + count * 8);
}

function hasRoleDefinition(prompt: string): boolean {
  const roleIndicators = ['you are', 'act as', 'as a', 'your role', 'expert', 'assistant'];
  return roleIndicators.some(ind => prompt.toLowerCase().includes(ind));
}

function hasOutputFormat(prompt: string): boolean {
  const formatIndicators = ['format:', 'structure:', 'include:', 'provide:', 'output:', 'please provide', 'response should'];
  return formatIndicators.some(ind => prompt.toLowerCase().includes(ind));
}

function hasVagueLanguage(prompt: string): boolean {
  const vagueTerms = ['something', 'anything', 'stuff', 'things', 'good', 'nice', 'interesting', 'appropriate'];
  return vagueTerms.some(term => prompt.toLowerCase().includes(term));
}

function hasContext(prompt: string): boolean {
  return prompt.length > 100 || prompt.toLowerCase().includes('context') || prompt.toLowerCase().includes('background');
}

function hasConstraints(prompt: string): boolean {
  const constraintIndicators = ['constraint', 'limit', 'only', 'must not', 'do not', 'avoid', 'requirement', 'must be'];
  return constraintIndicators.some(ind => prompt.toLowerCase().includes(ind));
}

function hasExamples(prompt: string): boolean {
  return prompt.toLowerCase().includes('example') || prompt.includes('e.g.') || prompt.includes('i.e.');
}

function hasCallToAction(prompt: string): boolean {
  const ctaIndicators = ['please', 'can you', 'could you', 'help me', 'i need', 'i want'];
  return ctaIndicators.some(ind => prompt.toLowerCase().includes(ind));
}

function replaceVagueTerms(prompt: string): string {
  const replacements: Record<string, string> = {
    'something': 'a specific item or concept',
    'anything': 'the relevant information',
    'stuff': 'the necessary details',
    'things': 'the key elements',
    'good': 'effective and well-structured',
    'nice': 'engaging and professional',
    'interesting': 'compelling and relevant',
    'appropriate': 'suitable for the target audience',
  };

  let result = prompt;
  Object.entries(replacements).forEach(([vague, specific]) => {
    const regex = new RegExp(`\\b${vague}\\b`, 'gi');
    result = result.replace(regex, specific);
  });

  return result;
}

function generateSuggestions(input: GenerationInput, tips: string[]): string[] {
  const suggestions: string[] = [];

  if (input.context.length < 30) {
    suggestions.push('Add more context about your specific situation or requirements');
  }

  if (!input.additionalInstructions) {
    suggestions.push('Include additional instructions for more tailored output');
  }

  if (!input.difficulty || input.difficulty === 'beginner') {
    suggestions.push('Consider specifying "intermediate" or "advanced" difficulty for more sophisticated prompts');
  }

  // Add relevant tips from the template
  tips.slice(0, 2).forEach(tip => {
    if (!suggestions.includes(tip)) {
      suggestions.push(tip);
    }
  });

  return suggestions;
}
