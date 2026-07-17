import {
  Sparkles,
  Zap,
  Library,
  Target,
  RefreshCcw,
  Star,
  Layers,
  Search,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const features = [
  {
    icon: Sparkles,
    title: 'Prompt Generator',
    description:
      'Create high-quality prompts tailored to your specific needs and target AI model.',
    href: '/generator',
  },
  {
    icon: Target,
    title: 'Prompt Optimizer',
    description:
      'Transform rough ideas into polished, effective prompts with actionable suggestions.',
    href: '/optimizer',
  },
  {
    icon: Library,
    title: 'Extensive Library',
    description:
      'Access thousands of pre-built prompts for coding, marketing, writing, and more.',
    href: '/library',
  },
  {
    icon: Layers,
    title: 'Multi-Model Support',
    description:
      ' optimized for ChatGPT, Claude, Gemini, Grok, Perplexity, Cursor, and more.',
    href: '/library',
  },
  {
    icon: Star,
    title: 'Community Ratings',
    description:
      'Discover the best prompts based on real user feedback and success rates.',
    href: '/library',
  },
  {
    icon: RefreshCcw,
    title: 'Continuous Updates',
    description:
      'Stay current with the latest prompt techniques and AI model capabilities.',
    href: '/blog',
  },
  {
    icon: Search,
    title: 'Smart Search',
    description:
      'Find exactly what you need with powerful filtering by model, category, and use case.',
    href: '/library',
  },
  {
    icon: Zap,
    title: 'Instant Results',
    description:
      'No waiting. Generate and optimize prompts in real-time with our template engine.',
    href: '/generator',
  },
];

export function FeaturesSection() {
  return (
    <section className="section-xl bg-muted/30">
      <div className="container-xl">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Everything you need to master AI prompts
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From generation to optimization, our platform gives you the tools to create
            prompts that get results.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Link key={feature.title} href={feature.href} className="group">
              <Card className="h-full transition-all duration-200 hover:shadow-md hover:border-accent/50 bg-card">
                <CardContent className="p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent mb-4 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
