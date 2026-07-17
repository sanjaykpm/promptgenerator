'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Search,
  HelpCircle,
  MessageCircle,
  Mail,
  BookOpen,
  Video,
  FileText,
  ExternalLink,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';

const faqCategories = [
  {
    category: 'Getting Started',
    icon: BookOpen,
    questions: [
      {
        question: 'What is PromptGenerator?',
        answer: 'PromptGenerator is an AI-powered platform that helps you create, optimize, and organize prompts for various AI models like ChatGPT, Claude, and Gemini. Our tools help you craft better prompts for better AI results.',
      },
      {
        question: 'How do I create my first prompt?',
        answer: 'Visit the Generator page, select your target AI model, enter your topic or goal, and click "Generate". You can then refine the prompt using our optimization tools before saving it to your library.',
      },
      {
        question: 'Is PromptGenerator free to use?',
        answer: 'Yes! We offer a free tier with 5 prompt generations per month. Our Pro plan includes unlimited generations, advanced optimization features, and priority support.',
      },
    ],
  },
  {
    category: 'Features',
    icon: Video,
    questions: [
      {
        question: 'What is prompt optimization?',
        answer: 'Prompt optimization analyzes your prompt and suggests improvements based on best practices for your selected AI model. It can improve clarity, add context, and structure your prompt for better results.',
      },
      {
        question: 'How do I save prompts to my library?',
        answer: 'When viewing any prompt (generated or from the community), click the "Save" button. Saved prompts are stored in your personal library and can be organized with tags and categories.',
      },
      {
        question: 'Can I share prompts with my team?',
        answer: 'Currently, prompts can be shared publicly via the community library. Team collaboration features are coming soon for Enterprise plans.',
      },
    ],
  },
  {
    category: 'Account & Billing',
    icon: FileText,
    questions: [
      {
        question: 'How do I upgrade to Pro?',
        answer: 'Pricing is launching soon. Join our waitlist on the Pricing page to be notified when subscriptions become available, and get early adopter discounts.',
      },
      {
        question: 'How do I cancel my subscription?',
        answer: 'You can cancel anytime from your Account Settings page. Your access will continue until the end of your billing period.',
      },
      {
        question: 'Do you offer refunds?',
        answer: 'We offer a 14-day money-back guarantee for annual plans and 7 days for monthly plans. Contact support if you are not satisfied.',
      },
    ],
  },
  {
    category: 'Technical',
    icon: HelpCircle,
    questions: [
      {
        question: 'Which AI models are supported?',
        answer: 'We support prompts for ChatGPT (GPT-4, GPT-3.5), Claude (Opus, Sonnet, Haiku), Gemini, LLaMA, and other popular models. Each model has specific optimization techniques.',
      },
      {
        question: 'Why is my prompt generation slow?',
        answer: 'Generation speed depends on server load and prompt complexity. Try refreshing the page or simplifying your request. If issues persist, check our status page.',
      },
      {
        question: 'Is my data secure?',
        answer: 'Yes. We use Supabase for secure data storage with row-level security. Your prompts are private by default and only shared publicly if you choose to publish them.',
      },
    ],
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const filteredFaqs = searchQuery
    ? faqCategories.map((cat) => ({
        ...cat,
        questions: cat.questions.filter(
          (q) =>
            q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.answer.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter((cat) => cat.questions.length > 0)
    : faqCategories;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you within 24 hours.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg" id="main-content">
        <div className="container-xl max-w-5xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Help & Support
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Find answers, learn how to use PromptGenerator, or get in touch with our team
            </p>
          </div>

          {/* Search */}
          <div className="relative max-w-xl mx-auto mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg"
            />
          </div>

          {/* FAQ Sections */}
          <div className="space-y-8 mb-16">
            {filteredFaqs.map((section) => (
              <div key={section.category}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <section.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h2 className="text-xl font-bold">{section.category}</h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {section.questions.map((faq, index) => (
                    <AccordionItem key={index} value={`${section.category}-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
            {searchQuery && filteredFaqs.length === 0 && (
              <div className="text-center py-8">
                <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  No results found for "{searchQuery}"
                </p>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            <Button variant="outline" className="h-auto py-6" asChild>
              <Link href="/library">
                <BookOpen className="h-5 w-5 mr-3 shrink-0" />
                <div className="text-left">
                  <div className="font-semibold">Browse Library</div>
                  <div className="text-sm text-muted-foreground">Explore community prompts</div>
                </div>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-6" asChild>
              <Link href="/blog">
                <FileText className="h-5 w-5 mr-3 shrink-0" />
                <div className="text-left">
                  <div className="font-semibold">Read Blog</div>
                  <div className="text-sm text-muted-foreground">Tips and tutorials</div>
                </div>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-6" asChild>
              <a href="https://discord.gg/promptgenerator" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5 mr-3 shrink-0" />
                <div className="text-left">
                  <div className="font-semibold">Join Discord</div>
                  <div className="text-sm text-muted-foreground">Community support</div>
                </div>
                <ExternalLink className="h-4 w-4 ml-auto shrink-0" />
              </a>
            </Button>
          </div>

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Contact Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, subject: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    placeholder="Describe your question or issue..."
                    required
                  />
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
