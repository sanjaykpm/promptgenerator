# PromptGenerator

The Ultimate AI Prompt Platform for Every AI Model.

## Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page
│   ├── not-found.tsx       # 404 page
│   └── globals.css         # Global styles and CSS variables
│
├── components/             # React components
│   ├── ui/                 # Base UI components (shadcn/ui)
│   ├── sections/           # Page section components
│   ├── header.tsx          # Site header with nav
│   ├── footer.tsx          # Site footer
│   ├── mobile-menu.tsx     # Mobile slide-in menu
│   └── theme-toggle.tsx    # Dark/light mode toggle
│
├── lib/                    # Utility functions and shared logic
│   ├── utils.ts            # Common utilities (cn, etc.)
│   └── promptEngine.ts     # [Phase 2] Prompt generation logic
│
├── hooks/                  # Custom React hooks
│   └── use-toast.ts        # Toast notification hook
│
├── types/                  # TypeScript type definitions
│   └── index.ts            # Shared type definitions
│
└── public/                 # Static assets
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animation**: Framer Motion
- **Fonts**: next/font (Space Grotesk + Inter)

## Design System

### Typography
- **Display**: Space Grotesk - for headings and brand
- **Body**: Inter - for body text and UI

### Colors
- Semantic color tokens via CSS variables
- Light and dark mode variants
- Primary colors based on slate/slate
- Accent: Teal/Cyan

### Spacing
- Based on 4px units (8px scale)
- Consistent spacing across all components

## Phase Roadmap

- **Phase 1** (Current): Foundation & Design System
- **Phase 2**: Prompt Generator + Optimizer
- **Phase 3**: Prompt Library + Search
- **Phase 4**: Database, Auth & User Accounts
- **Phase 5**: Community Features
- **Phase 6**: Monetization
- **Phase 7**: SEO Layer & Landing Pages
- **Phase 8**: Admin Panel & Launch Hardening
