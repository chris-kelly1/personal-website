## Personal Portfolio — Development Plan

This plan operationalizes SPEC.md into concrete milestones, tasks, and acceptance criteria. Work is sequenced so each step builds on the last, with clear dependency notes, file touch-points, and PR checklists.

### Guiding principles

- **Quality bar**: TypeScript strict, ESLint + Prettier clean, WCAG 2.1 AA, Lighthouse ≥ targets.
- **Delivery style**: Small, incremental PRs; feature branches; CI must pass before merge.
- **Scope**: MVP aligns to SPEC.md §§1–15, 18–20. Future items tracked in Backlog.

## Work Breakdown Structure (WBS)

1. Environment and tooling
2. Content models and seed content
3. Layout shell and navigation
4. Core sections scaffolding
5. Dialogs and interactions
6. Performance, SEO, accessibility polish
7. Deployment and verification
8. Post-launch follow-ups

## Milestone 0 — Content & Assets Prep (Pre-dev)

**Objectives**

- Gather required content and images per SPEC.md §18.

**Tasks (blocking later work)**

- [ ] Headshot 400×400 and 200×200 (webp + jpg)
- [ ] Hero banner 1920×1080 / 1440×810 / 768×432 (webp + jpg)
- [ ] 200-word bio + tagline + title
- [ ] Skills list (15–20)
- [ ] Project entries (3–6): titles, blurbs, descriptions, tech, highlights, links, thumbnails 800×600
- [ ] Experience entries (2–4): role, dates, bullets, logos (SVG preferred)

**Deliverables**

- Images placed under `public/images/...`
- Draft TS content objects ready for validation in `src/content/`.

## Milestone 1 — Foundation (Day 1–2)

**Objectives**

- Initialize project, tooling, linting, formatting, and CI.

**Tasks (in order)**

1. [ ] Init Vite React TS app; set Node 20 and pnpm
2. [ ] Install Tailwind, shadcn/ui, lucide-react, Framer Motion
3. [ ] Configure ESLint (typescript-eslint) and Prettier (+ tailwind plugin)
4. [ ] Add Husky + lint-staged pre-commit hooks
5. [ ] Create folder structure per SPEC.md §11
6. [ ] Add Zod schemas and types in `src/types/content.ts` (SPEC §5)
7. [ ] Add example content in `src/content/` (profile, projects, experience) with Zod validation
8. [ ] Add utility scaffolding (`src/lib/utils.ts`, `src/lib/scroll.ts`)
9. [ ] Setup Vitest + RTL; add minimal tests for schemas and utils

**Files (create/update)**

- `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `tsconfig*.json`, `index.html`
- `tailwind.config.ts`, `postcss.config.js`, `src/index.css`
- `src/types/content.ts`, `src/content/*.ts`, `src/lib/*.ts`, `src/utils/validation.ts`
- `.eslintrc.cjs`, `.prettierrc`, `.gitignore`, `.env.example`, `.husky/`, `lint-staged` config
- `.github/workflows/ci.yml`

**Commands**

```bash
pnpm create vite personal-website --template react-ts
pnpm add -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin prettier eslint-config-prettier eslint-plugin-react eslint-plugin-react-hooks prettier-plugin-tailwindcss husky lint-staged vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
pnpm add tailwindcss postcss autoprefixer @radix-ui/react-dialog class-variance-authority tailwind-merge lucide-react framer-motion zod
pnpm dlx tailwindcss init -p
```

**Acceptance criteria**

- All scripts run: `pnpm dev`, `pnpm lint`, `pnpm format`, `pnpm type-check`, `pnpm test`
- CI workflow executes lint + type-check + test on PRs
- Zod schemas match SPEC §5; sample content validates

**PR checklist**

- [ ] No ESLint/TS errors; tests pass
- [ ] README quick start updated
- [ ] CI green

## Milestone 2 — Layout & Navigation (Day 2–3)

**Objectives**

- Implement sticky header, section wrapper, footer, and smooth scroll.

**Tasks (in order; depends on Milestone 1)**

1. [ ] Build `components/layout/Header.tsx` with sticky show/hide on scroll (SPEC §6 Navigation)
2. [ ] Add mobile menu (hamburger → drawer with focus trap)
3. [ ] Create `components/layout/Section.tsx` for consistent section scaffolding
4. [ ] Build `components/layout/Footer.tsx` with back-to-top
5. [ ] Implement `useActiveSection` and `useScrollDirection` hooks
6. [ ] Implement `lib/scroll.ts` smooth scroll with 80px offset

**Acceptance criteria**

- Header hides on scroll down, shows on scroll up; active section indicated via IntersectionObserver
- Keyboard navigation works; focus trapped in mobile drawer
- Back-to-top button smooth scrolls

**Tests**

- Unit: scroll utilities, active section logic
- Integration: navigate via header links, mobile menu open/close

**PR checklist**

- [ ] Keyboard trap verified; `Escape` closes drawer
- [ ] `prefers-reduced-motion` respected for scroll/animation

## Milestone 3 — Content Sections (Day 3–5)

**Objectives**

- Implement Hero, About, Projects grid, Experience timeline/cards, Contact basics.

**Tasks (depends on Milestone 2)**

1. [ ] `sections/Hero.tsx` with parallax banner and profile card
2. [ ] `sections/About.tsx` with skills grid and resume link
3. [ ] `cards/ProjectCard.tsx` and `sections/ProjectsSection.tsx`
4. [ ] `cards/ExperienceItem.tsx` and `sections/ExperienceSection.tsx`
5. [ ] `sections/ContactSection.tsx` (links only initially)
6. [ ] Shared: `Tag`, `ExternalLink`, `IconLinkRow`, `LoadingSpinner`, `ErrorBoundary`

**Acceptance criteria**

- Responsive layouts align with SPEC IA (§3) across sm→2xl breakpoints
- Keyboard-focusable interactive elements; images have alts/fallbacks
- Projects and Experience render from validated TS content

**Tests**

- Integration: sections render, cards keyboard-focusable
- Manual: images load with fallbacks; responsive from 360px

## Milestone 4 — Dialogs & Interactions (Day 5–6)

**Objectives**

- Implement accessible dialogs for Projects and Experience + micro-interactions.

**Tasks (depends on Milestone 3)**

1. [ ] `dialogs/ProjectDialog.tsx` with details, links, keyboard support
2. [ ] `dialogs/ExperienceDialog.tsx` with details, links, keyboard support
3. [ ] Focus management: focus-trap; restore focus to trigger on close
4. [ ] Framer Motion variants: card hover, modal transitions, section reveals
5. [ ] Loading states and error boundaries wired where needed

**Acceptance criteria** (SPEC §8 Dialog Accessibility)

- `role="dialog"`, `aria-modal`, labelled-by/desc-by; `Escape` closes; focus restored
- Animations respect `prefers-reduced-motion`

**Tests**

- Integration: open/close modals with keyboard; focus restored to trigger

## Milestone 5 — Polish, Performance, SEO, A11y (Day 6–7)

**Objectives**

- Hit Lighthouse targets; add meta/OG/JSON-LD; responsive images and lazy-loading.

**Tasks (depends on Milestone 4)**

1. [ ] Implement responsive images (webp/avif + jpg fallback); eager above the fold
2. [ ] Add `<link rel="preload">` for fonts/hero; preconnect to fonts (SPEC §9)
3. [ ] Add SEO and social meta in `index.html` (SPEC §10) + JSON-LD
4. [ ] Code-split heavy sections if needed; tree-shake icons
5. [ ] Audit color contrast, focus ring, touch targets; fix issues
6. [ ] Cross-browser tests (Chrome, Firefox, Safari, Edge); mobile iOS/Android

**Acceptance criteria**

- Lighthouse: Perf ≥ 90, A11y ≥ 95, BP ≥ 90, SEO = 100
- CLS < 0.1, LCP < 2.5s, FCP < 1.8s on mid-range device/network

**Tests**

- Manual: Lighthouse, contrast checks, keyboard traversal end-to-end

## Milestone 6 — Deployment (Day 7)

**Objectives**

- Production build, deploy, domain, analytics, OG preview validation.

**Tasks (depends on Milestone 5)**

1. [ ] Optimize production build; ensure `vercel.json` headers and caching in place
2. [ ] Deploy to Vercel/Netlify; set custom domain and SSL
3. [ ] Configure analytics (Plausible/GA) via `.env`
4. [ ] Validate OG/Twitter previews

**Acceptance criteria**

- Site live on custom domain; SSL active; analytics receiving data
- No console errors in production

## Post-Launch (Weeks 1–2)

**Week 1**

- [ ] Monitor analytics; check Core Web Vitals
- [ ] Review error reports; gather feedback

**Week 2**

- [ ] A/B test CTA copy/placement; optimize images based on usage
- [ ] Add missing portfolio pieces; refine meta descriptions

## Engineering Playbook (cross-cutting)

### Branching & commits

- Branches: `develop` → `feature/*` → PR to `develop` → merge to `main` via release.
- Conventional Commits: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

### CI gates

- On PR: install, lint, type-check, test, build. Block merge on failure.
- Required checks: ESLint clean, TS pass, unit/integration tests pass.

### Testing scope (SPEC §14)

- Unit: Zod schemas, scroll utilities, date formatting, URL hash parsing.
- Integration: navigation via header, modal keyboard flows, mobile menu; optional form.
- Manual checklist (SPEC §14) run on every release candidate.

### Accessibility checklist (SPEC §8)

- [ ] Color contrast meets 4.5:1 (3:1 large text)
- [ ] Visible focus ring with 2px offset; logical tab order
- [ ] All interactive elements keyboard reachable; `Enter`/`Space` behavior
- [ ] Motion honors `prefers-reduced-motion`
- [ ] Dialog semantics and focus management validated

### Performance checklist (SPEC §9)

- [ ] Preload critical fonts/images; lazy-load non-critical
- [ ] Bundle < 200KB gzipped (excluding images); icon tree-shaking
- [ ] LCP, CLS targets met on Lighthouse Mobile

### SEO/Metadata (SPEC §10)

- [ ] Canonical, author, description meta present
- [ ] Open Graph + Twitter meta with correct image dimensions
- [ ] JSON-LD Person schema populated

## Dependencies map (high-level)

- M0 blocks M1 content rendering completeness
- M1 → M2 (hooks and layout rely on foundation)
- M2 → M3 (sections rely on layout + hooks)
- M3 → M4 (dialogs rely on sections’ data)
- M4 → M5 (polish relies on full UI)
- M5 → M6 (deploy after polish)

## Issue seeds (create as GitHub issues)

- Setup: Initialize project and tooling
- UI: Header sticky with mobile drawer
- Hook: `useActiveSection`
- Hook: `useScrollDirection`
- UI: Section wrapper
- UI: Footer with back-to-top
- Section: Hero with parallax
- Section: About with skills grid
- Section: Projects grid + `ProjectCard`
- Section: Experience timeline + `ExperienceItem`
- Dialog: `ProjectDialog` A11y-compliant
- Dialog: `ExperienceDialog` A11y-compliant
- Shared: `Tag`, `ExternalLink`, `IconLinkRow`, `LoadingSpinner`, `ErrorBoundary`
- Perf: Responsive images + preloads
- SEO: Meta + JSON-LD
- A11y: Audit fixes
- Deploy: Vercel + analytics + OG validation

## Environment & scripts

```bash
cp .env.example .env.local
pnpm dev
pnpm lint && pnpm type-check && pnpm test
pnpm build && pnpm preview
```

## Backlog (Post-MVP)

- Dark mode (system + toggle with persistence)
- Blog (MDX), Contact form (EmailJS)
- Project filters, Image lightbox
- CMS integration, Testimonials, Newsletter, Advanced analytics

## Release Criteria (aligns to SPEC §20)

- [ ] All acceptance criteria per milestone satisfied
- [ ] Lighthouse targets met
- [ ] Deployed on custom domain with SSL
- [ ] Analytics active; OG preview validated
- [ ] Cross-browser/device tested; no console errors
- [ ] README updated; shared with 3+ people for feedback
