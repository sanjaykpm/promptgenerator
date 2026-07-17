import './globals.css';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { AuthProvider } from '@/hooks/use-auth';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://promptgenerator.ai'),
  title: {
    default: 'PromptGenerator - The Ultimate AI Prompt Platform for Every AI Model',
    template: `%s | PromptGenerator`,
  },
  description: 'Generate, optimize, and organize prompts for every AI model. ChatGPT, Claude, Gemini, and more - all in one powerful platform.',
  keywords: ['AI prompts', 'prompt engineering', 'ChatGPT prompts', 'Claude prompts', 'prompt generator', 'prompt optimizer'],
  authors: [{ name: 'PromptGenerator' }],
  creator: 'PromptGenerator',
  publisher: 'PromptGenerator',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://promptgenerator.ai',
    siteName: 'PromptGenerator',
    title: 'PromptGenerator - The Ultimate AI Prompt Platform for Every AI Model',
    description: 'Generate, optimize, and organize prompts for every AI model. ChatGPT, Claude, Gemini, and more - all in one powerful platform.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PromptGenerator - AI Prompt Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PromptGenerator - The Ultimate AI Prompt Platform for Every AI Model',
    description: 'Generate, optimize, and organize prompts for every AI model.',
    images: ['/og-image.png'],
    creator: '@promptgenerator',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {/* Skip to main content link for accessibility */}
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
