'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Zap, Crown, Check, Bell, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-5xl">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Bell className="h-3 w-3 mr-1" />
              Coming Soon
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              We're crafting the perfect plans to help you supercharge your AI prompt workflow.
              Be the first to know when we launch.
            </p>
          </div>

          {/* Pricing Cards Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Free Tier */}
            <Card className="relative opacity-75">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto mb-3 p-2 rounded-full bg-muted">
                  <Sparkles className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardTitle>Free</CardTitle>
                <p className="text-3xl font-bold mt-2">$0</p>
                <p className="text-sm text-muted-foreground">Forever free</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>5 prompt generations/month</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>Access to community library</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>Basic prompt optimizer</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full" disabled>
                  Coming Soon
                </Button>
              </CardContent>
            </Card>

            {/* Pro Tier */}
            <Card className="relative border-accent/50 shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-accent text-accent-foreground">
                  Most Popular
                </Badge>
              </div>
              <CardHeader className="text-center pb-2">
                <div className="mx-auto mb-3 p-2 rounded-full bg-accent/10">
                  <Zap className="h-5 w-5 text-accent" />
                </div>
                <CardTitle>Pro</CardTitle>
                <p className="text-3xl font-bold mt-2">$19</p>
                <p className="text-sm text-muted-foreground">per month</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" />
                    <span>Unlimited prompt generations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" />
                    <span>Advanced AI optimization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" />
                    <span>Save unlimited prompts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" />
                    <span>Priority support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" />
                    <span>Custom prompt templates</span>
                  </div>
                </div>
                <Button className="w-full" disabled>
                  Coming Soon
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Tier */}
            <Card className="relative opacity-75">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto mb-3 p-2 rounded-full bg-muted">
                  <Crown className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardTitle>Enterprise</CardTitle>
                <p className="text-3xl font-bold mt-2">Custom</p>
                <p className="text-sm text-muted-foreground">Contact for pricing</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>Everything in Pro</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>Team collaboration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>API access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>Custom integrations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span>Dedicated support</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full" disabled>
                  Coming Soon
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Newsletter Signup */}
          <Card className="max-w-xl mx-auto">
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <h3 className="text-xl font-semibold mb-2">Get Notified</h3>
                <p className="text-muted-foreground">
                  Be the first to know when we launch pricing. Early supporters get exclusive discounts.
                </p>
              </div>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-md border bg-background"
                  disabled
                />
                <Button type="submit" disabled>
                  Notify Me
                </Button>
              </form>
              <p className="text-xs text-muted-foreground text-center mt-2">
                No spam. Unsubscribe anytime.
              </p>
            </CardContent>
          </Card>

          {/* Feature Comparison */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8">What's Included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Sparkles,
                  title: 'Prompt Generator',
                  description: 'AI-powered prompt creation for any use case',
                },
                {
                  icon: Zap,
                  title: 'Smart Optimizer',
                  description: 'Automatically improve prompt quality and effectiveness',
                },
                {
                  icon: Crown,
                  title: 'Prompt Library',
                  description: 'Access thousands of community-tested prompts',
                },
                {
                  icon: Check,
                  title: 'Save & Organize',
                  description: 'Build your personal collection of winning prompts',
                },
              ].map((feature) => (
                <div key={feature.title} className="text-center">
                  <div className="mx-auto mb-3 p-3 rounded-full bg-accent/10 w-fit">
                    <feature.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              In the meantime, try our free tools and join the community.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button asChild>
                <Link href="/generator">
                  Try Generator
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/library">
                  Browse Library
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
