import { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/sections/hero';
import { FeaturesSection } from '@/components/sections/features';
import { SocialProofSection } from '@/components/sections/social-proof';
import { CTASection } from '@/components/sections/cta';

export const metadata: Metadata = {
  title: 'PromptGenerator - The Ultimate AI Prompt Platform for Every AI Model',
  description: 'Generate, optimize, and organize prompts for every AI model. ChatGPT, Claude, Gemini, and more - all in one powerful platform.',
  openGraph: {
    title: 'PromptGenerator - The Ultimate AI Prompt Platform',
    description: 'Generate, optimize, and organize prompts for every AI model. ChatGPT, Claude, Gemini, and more.',
  },
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <SocialProofSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
