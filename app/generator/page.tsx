'use client';

import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PromptResultCard } from '@/components/prompt-result-card';
import { LoadingSkeleton } from '@/components/loading-skeleton';
import { generatePrompt, type GenerationOutput } from '@/lib/promptEngine';
import { AI_MODELS, USE_CASES, DIFFICULTY_LEVELS, type AIModelId, type UseCaseId } from '@/lib/constants';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

const generatorSchema = z.object({
  targetModel: z.string().min(1, 'Please select an AI model'),
  useCase: z.string().min(1, 'Please select a use case'),
  context: z.string().min(10, 'Please provide at least 10 characters of context'),
  additionalInstructions: z.string().optional(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
});

type GeneratorFormData = z.infer<typeof generatorSchema>;

interface UseCaseField {
  id: string;
  label: string;
  placeholder: string;
  required?: boolean;
}

const USE_CASE_FIELDS: Record<string, UseCaseField[]> = {
  coding: [
    { id: 'language', label: 'Programming Language', placeholder: 'e.g., Python, JavaScript, TypeScript', required: true },
    { id: 'framework', label: 'Framework/Library', placeholder: 'e.g., React, Django, Express (optional)' },
    { id: 'taskType', label: 'Task Type', placeholder: 'e.g., API endpoint, data processing, bug fix', required: true },
  ],
  marketing: [
    { id: 'industry', label: 'Industry', placeholder: 'e.g., SaaS, E-commerce, Healthcare', required: true },
    { id: 'channel', label: 'Channel', placeholder: 'e.g., email, social media, landing page', required: true },
    { id: 'goal', label: 'Marketing Goal', placeholder: 'e.g., lead generation, brand awareness', required: true },
  ],
  writing: [
    { id: 'contentType', label: 'Content Type', placeholder: 'e.g., blog post, whitepaper, newsletter', required: true },
    { id: 'tone', label: 'Tone', placeholder: 'e.g., professional, conversational, authoritative', required: true },
    { id: 'audience', label: 'Target Audience', placeholder: 'e.g., C-level executives, developers, beginners', required: true },
  ],
  seo: [
    { id: 'contentType', label: 'Content Type', placeholder: 'e.g., blog post, product page, guide', required: true },
    { id: 'targetKeywords', label: 'Target Keywords', placeholder: 'e.g., "AI prompt generator", "prompt engineering"', required: true },
    { id: 'intent', label: 'Search Intent', placeholder: 'e.g., informational, transactional, navigational', required: true },
  ],
  business: [
    { id: 'domain', label: 'Business Domain', placeholder: 'e.g., strategy, operations, finance', required: true },
    { id: 'objective', label: 'Objective', placeholder: 'e.g., market analysis, process improvement', required: true },
  ],
  education: [
    { id: 'subject', label: 'Subject', placeholder: 'e.g., programming, mathematics, writing', required: true },
    { id: 'level', label: 'Level', placeholder: 'e.g., beginner, intermediate, advanced', required: true },
    { id: 'learningStyle', label: 'Learning Style', placeholder: 'e.g., visual, hands-on, reading' },
  ],
  research: [
    { id: 'domain', label: 'Research Domain', placeholder: 'e.g., technology, healthcare, business', required: true },
    { id: 'depth', label: 'Depth', placeholder: 'e.g., overview, comprehensive, deep-dive', required: true },
  ],
  resume: [
    { id: 'experienceLevel', label: 'Experience Level', placeholder: 'e.g., entry-level, mid-level, senior', required: true },
    { id: 'industry', label: 'Industry', placeholder: 'e.g., technology, finance, healthcare', required: true },
    { id: 'roleType', label: 'Role Type', placeholder: 'e.g., individual contributor, manager', required: true },
  ],
  interview: [
    { id: 'role', label: 'Target Role', placeholder: 'e.g., Software Engineer, Product Manager', required: true },
    { id: 'companyType', label: 'Company Type', placeholder: 'e.g., startup, enterprise, FAANG', required: true },
    { id: 'interviewStage', label: 'Interview Stage', placeholder: 'e.g., phone screen, technical, behavioral', required: true },
  ],
  creative: [
    { id: 'genre', label: 'Genre', placeholder: 'e.g., literary fiction, sci-fi, poetry', required: true },
    { id: 'style', label: 'Style', placeholder: 'e.g., descriptive, minimalist, stream-of-consciousness' },
    { id: 'format', label: 'Format', placeholder: 'e.g., short story, novel excerpt, poem', required: true },
  ],
  analysis: [
    { id: 'dataType', label: 'Data Type', placeholder: 'e.g., sales data, user metrics, survey results', required: true },
    { id: 'analysisType', label: 'Analysis Type', placeholder: 'e.g., exploratory, statistical, predictive', required: true },
    { id: 'outputFormat', label: 'Output Format', placeholder: 'e.g., report, dashboard, summary' },
  ],
  summarization: [
    { id: 'contentType', label: 'Content Type', placeholder: 'e.g., article, report, transcript', required: true },
    { id: 'length', label: 'Summary Length', placeholder: 'e.g., short (1-2 sentences), medium (1 paragraph), long', required: true },
    { id: 'focus', label: 'Focus Areas', placeholder: 'e.g., main points, key statistics, action items' },
  ],
  'ai-agents': [
    { id: 'agentType', label: 'Agent Type', placeholder: 'e.g., chatbot, autonomous agent, tool-using', required: true },
    { id: 'capabilities', label: 'Required Capabilities', placeholder: 'e.g., web search, code execution' },
  ],
  'image-prompts': [
    { id: 'style', label: 'Image Style', placeholder: 'e.g., photorealistic, anime, oil painting', required: true },
    { id: 'aspectRatio', label: 'Aspect Ratio', placeholder: 'e.g., 16:9, 1:1, 4:3' },
    { id: 'details', label: 'Scene Details', placeholder: 'e.g., lighting, mood, composition', required: true },
  ],
  'video-prompts': [
    { id: 'style', label: 'Video Style', placeholder: 'e.g., cinematic, documentary, animated', required: true },
    { id: 'duration', label: 'Duration', placeholder: 'e.g., 30 seconds, 2 minutes' },
    { id: 'format', label: 'Format', placeholder: 'e.g., explanation, demonstration, story', required: true },
  ],
};

export default function GeneratorPage() {
  const [result, setResult] = useState<GenerationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [customFields, setCustomFields] = useState<Record<string, string>>({});
  const [selectedUseCase, setSelectedUseCase] = useState<string>('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<GeneratorFormData>({
    resolver: zodResolver(generatorSchema),
    defaultValues: {
      difficulty: 'intermediate',
    },
  });

  const watchModel = watch('targetModel');
  const watchUseCase = watch('useCase');

  const handleUseCaseChange = useCallback((value: string) => {
    setSelectedUseCase(value);
    setValue('useCase', value);
    setCustomFields({});
  }, [setValue]);

  const handleCustomFieldChange = (fieldId: string, value: string) => {
    setCustomFields(prev => ({ ...prev, [fieldId]: value }));
  };

  const onSubmit = async (data: GeneratorFormData) => {
    setIsLoading(true);
    setResult(null);

    // Simulate async generation (in real implementation, this would be an API call)
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      const output = generatePrompt({
        targetModel: data.targetModel as AIModelId,
        useCase: data.useCase as UseCaseId,
        context: data.context,
        additionalInstructions: data.additionalInstructions,
        difficulty: data.difficulty,
        customFields,
      });
      setResult(output);
    } catch (error) {
      console.error('Generation error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    const currentData = watch();
    if (currentData.context && currentData.targetModel && currentData.useCase) {
      onSubmit(currentData);
    }
  };

  const currentUseCaseFields: UseCaseField[] = selectedUseCase ? (USE_CASE_FIELDS[selectedUseCase] || []) : [];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-4xl">
          {/* Page header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-accent/10 text-accent mb-4">
              <Sparkles className="h-8 w-8" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              AI Prompt Generator
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
              Generate optimized prompts for any AI model. Select your use case, provide context, and get a high-quality prompt instantly.
            </p>
          </div>

          {/* Generator form */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Configure Your Prompt</CardTitle>
              <CardDescription>
                Select an AI model and use case to get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Model and Use Case */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="targetModel">Target AI Model *</Label>
                    <Select
                      value={watchModel}
                      onValueChange={(value) => setValue('targetModel', value)}
                    >
                      <SelectTrigger id="targetModel">
                        <SelectValue placeholder="Select AI model" />
                      </SelectTrigger>
                      <SelectContent>
                        {AI_MODELS.map(model => (
                          <SelectItem key={model.id} value={model.id}>
                            {model.name}
                            <span className="text-xs text-muted-foreground ml-2">({model.provider})</span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.targetModel && (
                      <p className="text-sm text-destructive">{errors.targetModel.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="useCase">Use Case *</Label>
                    <Select
                      value={watchUseCase}
                      onValueChange={handleUseCaseChange}
                    >
                      <SelectTrigger id="useCase">
                        <SelectValue placeholder="Select use case" />
                      </SelectTrigger>
                      <SelectContent>
                        {USE_CASES.map(uc => (
                          <SelectItem key={uc.id} value={uc.id}>
                            {uc.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.useCase && (
                      <p className="text-sm text-destructive">{errors.useCase.message}</p>
                    )}
                  </div>
                </div>

                {/* Difficulty */}
                <div className="space-y-2">
                  <Label htmlFor="difficulty">Prompt Complexity</Label>
                  <Select
                    value={watch('difficulty')}
                    onValueChange={(value) => setValue('difficulty', value as 'beginner' | 'intermediate' | 'advanced')}
                  >
                    <SelectTrigger id="difficulty">
                      <SelectValue placeholder="Select complexity level" />
                    </SelectTrigger>
                    <SelectContent>
                      {DIFFICULTY_LEVELS.map(level => (
                        <SelectItem key={level.id} value={level.id}>
                          <span className="font-medium">{level.name}</span>
                          <span className="text-xs text-muted-foreground ml-2">- {level.description}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dynamic fields based on use case */}
                {currentUseCaseFields.length > 0 && (
                  <div className="space-y-4 p-4 rounded-lg border bg-muted/30">
                    <h4 className="text-sm font-medium">Additional Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {currentUseCaseFields.map(field => (
                        <div key={field.id} className="space-y-2">
                          <Label htmlFor={`custom-${field.id}`}>
                            {field.label}
                            {field.required && <span className="text-destructive ml-1">*</span>}
                          </Label>
                          <Input
                            id={`custom-${field.id}`}
                            placeholder={field.placeholder}
                            value={customFields[field.id] || ''}
                            onChange={(e) => handleCustomFieldChange(field.id, e.target.value)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Context */}
                <div className="space-y-2">
                  <Label htmlFor="context">Context / What do you need? *</Label>
                  <Textarea
                    id="context"
                    placeholder="Describe what you're trying to accomplish. Be as specific as possible about your needs, constraints, and desired outcome..."
                    className="min-h-[120px]"
                    {...register('context')}
                  />
                  {errors.context && (
                    <p className="text-sm text-destructive">{errors.context.message}</p>
                  )}
                </div>

                {/* Additional instructions */}
                <div className="space-y-2">
                  <Label htmlFor="additionalInstructions">Additional Instructions (Optional)</Label>
                  <Textarea
                    id="additionalInstructions"
                    placeholder="Any specific requirements, constraints, or preferences for the prompt..."
                    className="min-h-[80px]"
                    {...register('additionalInstructions')}
                  />
                </div>

                {/* Submit */}
                <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Zap className="h-5 w-5 mr-2 animate-pulse" />
                      Generating...
                    </>
                  ) : (
                    <>
                      Generate Prompt
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results */}
          {isLoading && <LoadingSkeleton />}
          {result && !isLoading && (
            <PromptResultCard
              result={result}
              onRegenerate={handleRegenerate}
              isRegenerating={isLoading}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
