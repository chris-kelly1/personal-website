# Personal Portfolio — Product Specification

## React + TypeScript + Vite

### 1. Overview

- **Goal**: Single-page portfolio with hero, About, Projects (modal details), Experience (modal details), sticky nav
- **Audience**: Recruiters, hiring managers, collaborators
- **Tone**: Polished, fast, accessible, minimal
- **Primary Actions**: Jump via sticky anchors, open modal details, click GitHub/demo links
- **Key Features**: Smooth scroll, subtle motion, strong typography, responsive hero image, keyboard-accessible dialogs, rich link previews

### 2. Tech Stack & Conventions

#### Core Stack

- **Framework**: React 18+ with TypeScript 5+ (Vite 5+)
- **Node**: v20+ LTS
- **Package Manager**: pnpm (faster, disk-efficient)
- **UI**: Tailwind CSS 3.4+ with shadcn/ui (Dialog, Button, Card, ScrollArea)
- **Icons**: lucide-react (tree-shakeable)
- **Animation**: Framer Motion 11+ (section reveals, micro-interactions)
- **State**: Local state + URL hash anchors; no global store needed

#### Code Quality

- **Linting**: ESLint 8+ with typescript-eslint
- **Formatting**: Prettier 3+ with tailwindcss plugin
- **Git Hooks**: Husky + lint-staged (format/lint on commit)
- **TypeScript**: Strict mode enabled
- **Testing**: Vitest + React Testing Library (critical paths only)

#### Content & Assets

- **Content Source**: TypeScript files in `src/content/` with Zod validation
- **Images**: `/public/images` with webp/avif + jpg fallbacks
- **Image Requirements**:
  - Hero: 1920x1080, 1440x810, 768x432 (webp + jpg)
  - Headshot: 400x400, 200x200 (webp + jpg)
  - Project thumbnails: 800x600, 400x300 (webp + jpg)
  - Company logos: SVG preferred, or 200x200 PNG

### 3. Information Architecture

```
┌─────────────────────────────────────┐
│ Header (sticky)                     │
│ [Logo] About·Projects·Experience·Contact │
├─────────────────────────────────────┤
│ Hero Section                        │
│ ┌─────────────┐                     │
│ │ Profile Card│ (floating)          │
│ └─────────────┘                     │
├─────────────────────────────────────┤
│ About Section                       │
│ Bio + Skills + Resume Download      │
├─────────────────────────────────────┤
│ Projects Section                    │
│ [Card][Card][Card] → Modals         │
├─────────────────────────────────────┤
│ Experience Section                  │
│ [Timeline Items] → Modals           │
├─────────────────────────────────────┤
│ Contact Section                     │
│ Email + Socials + Optional Form     │
├─────────────────────────────────────┤
│ Footer                              │
│ Copyright · Back to Top             │
└─────────────────────────────────────┘
```

### 4. Component Architecture

```typescript
// Component hierarchy with props flow
App
├── Header (useActiveSection, scrollToSection)
├── Hero (profile data, parallax)
├── Section wrapper (id, className, children)
│   ├── About (profile data)
│   ├── ProjectsSection
│   │   ├── ProjectCard[] (onClick → setSelected)
│   │   └── ProjectDialog (selected, onClose)
│   ├── ExperienceSection
│   │   ├── ExperienceItem[] (onClick → setSelected)
│   │   └── ExperienceDialog (selected, onClose)
│   └── ContactSection (form optional)
└── Footer (socials, backToTop)

// Shared components
- Tag (variant, children)
- ExternalLink (href, children, icon)
- IconLinkRow (links[])
- LoadingSpinner
- ErrorBoundary
```

### 5. Data Models & Validation

```typescript
// src/types/content.ts
import { z } from "zod";

// Validation schemas
export const LinkSchema = z.object({
  label: z.string().min(1).max(50),
  href: z.string().url(),
  icon: z.string().optional(),
  ariaLabel: z.string().optional(),
});

export const ProjectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(100),
  blurb: z.string().min(10).max(200),
  description: z.string().min(50).max(2000),
  tech: z.array(z.string()).min(1).max(10),
  highlights: z.array(z.string().max(200)).max(5).optional(),
  links: z.array(LinkSchema).max(4).optional(),
  image: z.string().optional(),
  featured: z.boolean().default(false),
  year: z.string().regex(/^\d{4}$/),
});

export const ExperienceSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  company: z.string().min(1).max(100),
  role: z.string().min(1).max(100),
  location: z.string().max(100).optional(),
  start: z.string().regex(/^\d{4}-\d{2}$/), // YYYY-MM
  end: z.union([z.string().regex(/^\d{4}-\d{2}$/), z.literal("Present")]),
  blurb: z.string().min(10).max(200),
  details: z.array(z.string().max(300)).min(1).max(6),
  skills: z.array(z.string()).max(10).optional(),
  links: z.array(LinkSchema).max(3).optional(),
  logo: z.string().optional(),
});

export const ProfileSchema = z.object({
  name: z.string().min(1).max(100),
  title: z.string().min(1).max(100),
  tagline: z.string().min(10).max(200),
  bio: z.string().min(100).max(1000),
  headshot: z.string(),
  heroBanner: z.string(),
  email: z.string().email(),
  location: z.string().optional(),
  socials: z.array(LinkSchema).min(1).max(6),
  skills: z.array(z.string()).max(20).optional(),
  resumeUrl: z.string().optional(),
});

// Inferred types
export type Link = z.infer<typeof LinkSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
```

### 6. UX Specifications

#### Navigation

- **Sticky Behavior**: Show/hide on scroll direction (hide on scroll down, show on scroll up)
- **Active Detection**: IntersectionObserver with 50% threshold
- **Mobile Menu**: Hamburger → slide-in drawer (focus trap)
- **Scroll Behavior**: Smooth with 80px offset for sticky header

#### Interactions

- **Hero Parallax**: Subtle 0.5 speed ratio on banner
- **Card Hover**: Scale 1.02, translateY -4px, shadow elevation
- **Modal Transitions**: Fade + scale from trigger element
- **Loading States**: Skeleton screens for cards, spinner for lazy images
- **Error States**: Fallback UI for failed image loads

#### Responsive Breakpoints

```css
/* Tailwind defaults */
sm: 640px   /* Tablet portrait */
md: 768px   /* Tablet landscape */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
```

### 7. Visual Design System

```typescript
// tailwind.config.ts extensions
{
  colors: {
    accent: {
      DEFAULT: '#3B82F6', // blue-500
      hover: '#2563EB',   // blue-600
      muted: '#DBEAFE'    // blue-100
    }
  },
  animation: {
    'fade-in': 'fadeIn 0.5s ease-out',
    'slide-up': 'slideUp 0.5s ease-out',
    'scale-in': 'scaleIn 0.3s ease-out'
  },
  fontFamily: {
    sans: ['Inter var', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'monospace']
  }
}
```

### 8. Accessibility Requirements

#### WCAG 2.1 AA Compliance

- **Color Contrast**: 4.5:1 for normal text, 3:1 for large text
- **Focus Management**: Visible focus ring (2px offset), logical tab order
- **Keyboard Navigation**: All interactive elements reachable
- **Screen Reader**: Semantic HTML, ARIA labels, live regions for updates
- **Motion**: Respect `prefers-reduced-motion`
- **Touch Targets**: Minimum 44x44px

#### Dialog Accessibility

```typescript
// Modal implementation requirements
- role="dialog"
- aria-modal="true"
- aria-labelledby="{title-id}"
- aria-describedby="{desc-id}"
- Focus trap with focus-trap-react
- Restore focus to trigger on close
- Close on Escape key
```

### 9. Performance Requirements

#### Metrics (Lighthouse)

- **Performance**: ≥ 90
- **Accessibility**: ≥ 95
- **Best Practices**: ≥ 90
- **SEO**: 100

#### Optimization Targets

- **First Contentful Paint**: < 1.8s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Bundle Size**: < 200KB gzipped (excluding images)
- **Image Loading**: Lazy load below fold, eager above

#### Implementation

```html
<!-- Preloading critical resources -->
<link rel="preload" href="/fonts/inter-var.woff2" as="font" crossorigin />
<link rel="preload" href="/images/hero-banner.webp" as="image" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
```

### 10. SEO & Metadata

```html
<!-- index.html head requirements -->
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta
  name="description"
  content="[Your role] specializing in [expertise]. View my portfolio of [project types] and professional experience."
/>
<meta name="author" content="[Your Name]" />
<link rel="canonical" href="https://yourdomain.com" />

<!-- Open Graph -->
<meta property="og:title" content="[Name] - [Title]" />
<meta property="og:description" content="[Description]" />
<meta property="og:image" content="https://yourdomain.com/og-image.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:url" content="https://yourdomain.com" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="[Name] Portfolio" />

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:creator" content="@yourhandle" />

<!-- Favicon -->
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />

<!-- JSON-LD -->
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "[Your Name]",
    "url": "https://yourdomain.com",
    "sameAs": [
      "https://github.com/yourusername",
      "https://linkedin.com/in/yourusername"
    ],
    "jobTitle": "[Your Title]",
    "worksFor": {
      "@type": "Organization",
      "name": "[Current Company or Freelance]"
    }
  }
</script>
```

### 11. File Structure

```
personal-website/
├── .github/
│   └── workflows/
│       └── ci.yml              # Test + build validation
├── public/
│   ├── fonts/                  # Self-hosted fonts
│   ├── images/
│   │   ├── hero-banner.webp    # Multiple sizes
│   │   ├── headshot.jpg
│   │   ├── projects/
│   │   └── logos/
│   ├── docs/
│   │   └── resume.pdf
│   └── robots.txt
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css               # Tailwind directives
│   ├── types/
│   │   └── content.ts          # Types + Zod schemas
│   ├── content/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── experience.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Section.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── cards/
│   │   │   ├── ProjectCard.tsx
│   │   │   └── ExperienceItem.tsx
│   │   ├── dialogs/
│   │   │   ├── ProjectDialog.tsx
│   │   │   └── ExperienceDialog.tsx
│   │   └── shared/
│   │       ├── Tag.tsx
│   │       ├── ExternalLink.tsx
│   │       ├── IconLinkRow.tsx
│   │       ├── LoadingSpinner.tsx
│   │       └── ErrorBoundary.tsx
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── useScrollDirection.ts
│   │   └── useMediaQuery.ts
│   ├── lib/
│   │   ├── utils.ts            # cn() helper
│   │   ├── scroll.ts
│   │   └── analytics.ts        # GA/Plausible wrapper
│   └── utils/
│       └── validation.ts       # Content validators
├── .env.example
├── .eslintrc.cjs
├── .gitignore
├── .prettierrc
├── index.html
├── package.json
├── pnpm-lock.yaml
├── postcss.config.js
├── README.md
├── SPEC.md                     # This file
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json                 # Deployment config
└── vite.config.ts
```

### 12. Development Workflow

#### Git Strategy

```bash
main
├── develop
│   ├── feature/hero-section
│   ├── feature/projects-modal
│   └── fix/mobile-navigation
└── release/v1.0.0
```

- **Commit Convention**: Conventional Commits (feat, fix, docs, style, refactor, test, chore)
- **Branch Protection**: PR required for main, passing CI checks
- **Pre-commit**: Format, lint, type-check

#### Environment Variables

```env
# .env.example
VITE_SITE_URL=https://yourdomain.com
VITE_GA_ID=G-XXXXXXXXXX
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=xxx
```

### 13. Implementation Plan

#### Phase 1: Foundation (Day 1-2)

1. Initialize Vite + React + TypeScript
2. Setup Tailwind + shadcn/ui
3. Configure ESLint, Prettier, Husky
4. Create folder structure
5. Setup types and validation schemas
6. Add sample content data

#### Phase 2: Layout & Navigation (Day 2-3)

1. Build Header with mobile menu
2. Implement Section wrapper
3. Add Footer with back-to-top
4. Setup smooth scroll utilities
5. Implement useActiveSection hook

#### Phase 3: Content Sections (Day 3-5)

1. Hero with parallax and profile card
2. About section with skills grid
3. Projects grid with cards
4. Experience timeline/cards
5. Contact section (links only initially)

#### Phase 4: Modals & Interactions (Day 5-6)

1. Project dialog with full details
2. Experience dialog with details
3. Focus management and keyboard navigation
4. Loading states and error boundaries
5. Animation variants with Framer Motion

#### Phase 5: Polish & Optimization (Day 6-7)

1. Responsive image implementation
2. SEO meta tags and JSON-LD
3. Performance optimization (lazy loading, code splitting)
4. Accessibility audit and fixes
5. Cross-browser testing

#### Phase 6: Deployment (Day 7)

1. Production build optimization
2. Deploy to Vercel/Netlify
3. Configure custom domain
4. Setup analytics
5. Test OG preview on social platforms

### 14. Testing Strategy

#### Unit Tests (Vitest)

```typescript
// Critical paths only
- Content validation (Zod schemas)
- Scroll utilities
- Date formatting
- URL hash parsing
```

#### Integration Tests

```typescript
// User journeys
- Navigate via header links
- Open/close modals with keyboard
- Mobile menu interaction
- Form submission (if implemented)
```

#### Manual Testing Checklist

- [ ] All links work (internal and external)
- [ ] Modals open/close properly
- [ ] Keyboard navigation complete
- [ ] Mobile responsive from 360px
- [ ] Images load with proper fallbacks
- [ ] Form validates and submits (if present)
- [ ] Analytics events fire
- [ ] OG preview renders correctly

### 15. Deployment Configuration

#### Vercel (vercel.json)

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "framework": "vite",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 16. Post-Launch Checklist

#### Week 1

- [ ] Monitor analytics for user behavior
- [ ] Check Core Web Vitals in Search Console
- [ ] Review any error reports
- [ ] Gather feedback from initial visitors

#### Week 2

- [ ] A/B test CTA copy/placement
- [ ] Optimize images based on actual usage
- [ ] Add any missing portfolio pieces
- [ ] Refine meta descriptions based on search queries

### 17. Future Enhancements (Post-MVP)

#### Phase 2 Features

- **Dark Mode**: System preference + manual toggle with persistence
- **Blog Section**: MDX-based articles with syntax highlighting
- **Contact Form**: EmailJS integration with validation
- **Project Filters**: Filter by technology or year
- **Image Gallery**: Lightbox for project screenshots

#### Phase 3 Features

- **CMS Integration**: Contentful/Sanity for non-technical updates
- **Testimonials**: Client quotes with LinkedIn integration
- **Newsletter**: ConvertKit/Mailchimp signup
- **Advanced Analytics**: Heatmaps, session recording

### 18. Content Requirements

#### Before Development

- [ ] Professional headshot (400x400 minimum)
- [ ] Hero banner image (1920x1080 minimum)
- [ ] 200-word bio
- [ ] List of 15-20 key skills

#### Per Project (3-6 projects)

- [ ] Title and 50-word blurb
- [ ] 200-500 word description
- [ ] 3-5 bullet point highlights
- [ ] Tech stack list
- [ ] Screenshot/thumbnail (800x600)
- [ ] Live demo URL and/or GitHub URL

#### Per Experience (2-4 positions)

- [ ] Company name and logo
- [ ] Role title and dates
- [ ] 50-word summary
- [ ] 3-5 achievement bullets with metrics
- [ ] Technologies used

### 19. Success Metrics

#### Quantitative

- Page load time < 2 seconds
- Bounce rate < 40%
- Average session duration > 1 minute
- Contact/resume clicks > 5% of visitors
- Mobile traffic handled smoothly (> 50% expected)

#### Qualitative

- Professional appearance that builds trust
- Clear information hierarchy
- Smooth, frustration-free interactions
- Memorable user experience
- Accurate representation of skills/experience

### 20. Definition of Done

- [ ] All acceptance criteria met
- [ ] Lighthouse scores meet targets
- [ ] Deployed on custom domain
- [ ] SSL certificate active
- [ ] Analytics configured and receiving data
- [ ] OG preview validated on social platforms
- [ ] Tested on Chrome, Firefox, Safari, Edge
- [ ] Tested on iOS and Android devices
- [ ] No console errors in production
- [ ] README updated with setup instructions
- [ ] Shared with 3+ people for feedback
- [ ] LinkedIn and resume updated with portfolio URL

---

## Quick Start Commands

```bash
# Setup
git clone [repo]
cd personal-website
pnpm install
cp .env.example .env.local

# Development
pnpm dev          # Start dev server
pnpm lint         # Run ESLint
pnpm format       # Run Prettier
pnpm type-check   # Check TypeScript

# Build & Deploy
pnpm build        # Production build
pnpm preview      # Preview production build
pnpm deploy       # Deploy to Vercel

# Testing
pnpm test         # Run tests
pnpm test:ui      # Run tests with UI
```
