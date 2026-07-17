import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-md">
        <div className="container-xl max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: July 2026
          </p>

          <Card>
            <CardContent className="prose prose-stone dark:prose-invert max-w-none pt-6">
              <h2>Introduction</h2>
              <p>
                PromptGenerator ("we", "our", or "us") is committed to protecting your privacy.
                This Privacy Policy explains how we collect, use, and safeguard your information
                when you use our AI prompt generation platform.
              </p>

              <h2>Information We Collect</h2>
              <h3>Account Information</h3>
              <p>When you create an account, we collect:</p>
              <ul>
                <li>Email address</li>
                <li>Username and display name</li>
                <li>Profile information (optional): bio, avatar, website</li>
              </ul>

              <h3>Usage Data</h3>
              <p>We automatically collect:</p>
              <ul>
                <li>Prompts you create and save</li>
                <li>Prompts you like, comment on, or save</li>
                <li>Search queries and browsing activity</li>
                <li>Device and browser information</li>
                <li>IP address and approximate location</li>
              </ul>

              <h2>How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul>
                <li>Provide and improve our services</li>
                <li>Personalize your experience</li>
                <li>Send notifications and updates you request</li>
                <li>Analyze usage patterns to improve the platform</li>
                <li>Protect against abuse and enforce our Terms of Service</li>
              </ul>

              <h2>Information Sharing</h2>
              <p>We do not sell your personal information. We may share your data:</p>
              <ul>
                <li><strong>Public Content:</strong> Prompts you publish publicly are visible to all users</li>
                <li><strong>Service Providers:</strong> Third parties that help us operate the platform</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect rights</li>
                <li><strong>Business Transfers:</strong> In connection with merger, acquisition, or sale</li>
              </ul>

              <h2>Data Security</h2>
              <p>
                We implement industry-standard security measures including encryption,
                secure servers, and access controls. However, no internet transmission
                is 100% secure. We cannot guarantee absolute security of your data.
              </p>

              <h2>Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal data</li>
                <li>Correct inaccurate information</li>
                <li>Delete your account and data</li>
                <li>Export your prompts and data</li>
                <li>Opt-out of marketing communications</li>
              </ul>
              <p>
                To exercise these rights, visit your account settings or contact us at
                privacy@promptgenerator.app.
              </p>

              <h2>Cookies and Tracking</h2>
              <p>
                We use cookies and similar technologies to:
              </p>
              <ul>
                <li>Keep you signed in</li>
                <li>Remember your preferences</li>
                <li>Analyze platform usage</li>
                <li>Provide personalized content</li>
              </ul>
              <p>
                You can control cookies through your browser settings. Disabling cookies
                may affect platform functionality.
              </p>

              <h2>Third-Party Services</h2>
              <p>
                We use third-party services including:
              </p>
              <ul>
                <li>Supabase (database and authentication)</li>
                <li>Analytics providers</li>
                <li>Email service providers</li>
              </ul>
              <p>
                These providers have their own privacy policies and security measures.
              </p>

              <h2>Children's Privacy</h2>
              <p>
                Our platform is not intended for children under 13. We do not knowingly
                collect information from children under 13. If you believe a child has
                provided us with personal information, contact us immediately.
              </p>

              <h2>Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy periodically. We will notify you of
                material changes via email or platform notification. Continued use after
                changes constitutes acceptance of the updated policy.
              </p>

              <h2>Contact Us</h2>
              <p>
                For privacy-related questions or concerns, contact us at:
              </p>
              <ul>
                <li>Email: privacy@promptgenerator.app</li>
                <li>Address: [Company Address]</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
