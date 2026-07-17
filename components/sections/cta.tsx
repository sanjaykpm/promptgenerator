import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
  return (
    <section className="section-xl bg-muted/30">
      <div className="container-xl">
        <div className="rounded-2xl border bg-card p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5" />
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center justify-center p-2 rounded-full bg-accent/10 text-accent mb-6">
              <Sparkles className="h-6 w-6" />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-2xl mx-auto">
              Ready to create better prompts?
            </h2>

            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              Join thousands of users who are already creating better prompts with PromptGenerator.
              Start for free today.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="min-w-[180px] h-12 text-base" asChild>
                <Link href="/sign-up">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="min-w-[180px] h-12 text-base" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              No credit card required. Free tier includes 10 generations per day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
