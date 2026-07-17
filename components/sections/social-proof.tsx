import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const testimonials = [
  {
    quote:
      "PromptGenerator transformed how I work with AI. The optimizer took my rough ideas and turned them into prompts that actually work.",
    author: 'Sarah Chen',
    role: 'Product Manager at Vercel',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    fallback: 'SC',
  },
  {
    quote:
      "I've tried dozens of prompt libraries. This is the first one that feels genuinely useful. The model-specific optimizations make a real difference.",
    author: 'Marcus Johnson',
    role: 'Senior Engineer at Stripe',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    fallback: 'MJ',
  },
  {
    quote:
      "The prompt generator alone saved our team hours each week. We went from trial-and-error to consistent, high-quality outputs.",
    author: 'Emily Rodriguez',
    role: 'Content Lead at Notion',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    fallback: 'ER',
  },
];

const logos = [
  { name: 'Vercel', id: 'vercel' },
  { name: 'Stripe', id: 'stripe' },
  { name: 'Notion', id: 'notion' },
  { name: 'Linear', id: 'linear' },
  { name: 'Figma', id: 'figma' },
  { name: 'GitHub', id: 'github' },
];

export function SocialProofSection() {
  return (
    <section className="section-xl">
      <div className="container-xl">
        {/* Logos */}
        <div className="mb-16">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by teams at leading companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 max-w-3xl mx-auto">
            {logos.map((logo) => (
              <div
                key={logo.id}
                className="flex h-8 items-center justify-center text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              >
                <span className="font-display text-lg font-semibold tracking-tight">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="rounded-xl border bg-card p-6 flex flex-col"
            >
              <div className="flex-1">
                <p className="text-foreground/90">&ldquo;{testimonial.quote}&rdquo;</p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                  <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-sm">{testimonial.author}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16">
          <StatItem value="98%" label="Satisfaction Rate" />
          <StatItem value="2.5M+" label="Prompts Generated" />
          <StatItem value="150+" label="Countries" />
          <StatItem value="4.9" label="Average Rating" />
        </div>
      </div>
    </section>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl sm:text-3xl font-bold text-foreground">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
