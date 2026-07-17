'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles, Zap, BookOpen } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      damping: 25,
      stiffness: 300,
    },
  },
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />

      <div className="relative section-xl">
        <div className="container-xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-3xl text-center"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <Badge variant="accent" className="px-3 py-1">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                AI Prompt Platform for Every Model
              </Badge>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance"
            >
              Generate, Optimize, and Organize Your AI Prompts
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
            >
              The ultimate platform for creating better prompts for ChatGPT, Claude, Gemini, and every AI model.
              Save hours with our intelligent generator and optimizer.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button size="lg" className="min-w-[180px] h-12 text-base" asChild>
                <Link href="/generator">
                  Start Generating
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="min-w-[180px] h-12 text-base" asChild>
                <Link href="/library">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Library
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto"
            >
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Prompts</div>
              </div>
              <div className="text-center border-x">
                <div className="text-2xl sm:text-3xl font-bold text-foreground">12+</div>
                <div className="text-sm text-muted-foreground">AI Models</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-foreground">5K+</div>
                <div className="text-sm text-muted-foreground">Users</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            <FeatureCard
              icon={<Zap className="h-5 w-5" />}
              title="Lightning Fast"
              description="Generate optimized prompts in seconds, not hours."
            />
            <FeatureCard
              icon={<Sparkles className="h-5 w-5" />}
              title="AI-Powered"
              description="Built-in intelligence that understands prompt engineering."
            />
            <FeatureCard
              icon={<BookOpen className="h-5 w-5" />}
              title="Massive Library"
              description="Thousands of proven prompts for every use case."
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border bg-card/50 backdrop-blur-sm p-6 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
