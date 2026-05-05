# Aceternity · Warm — SYR Landing Page Bake-off

**Round 2 winner** — motion-rich, warm/emotional landing page variant for the SYR (Save Your Relationship) product.

Built on [Aceternity UI](https://ui.aceternity.com) with a rose-led palette, serif typography, and one cinematic hero moment — then quiet narrative beats all the way down.

## What makes this variant distinct

- **Hero**: Spotlight beam + TextGenerateEffect blur-in on the subhead — the strongest single moment in the bake-off
- **TracingBeam** in "How it works" — the vertical thread genuinely earns its place by visualising the three-step journey
- **BackgroundGradient** halo on the Pro pricing card (Aceternity's demo teal/purple swapped for rose tokens)
- **HoverEffect** cards for use-case scenarios
- Type pairing: Fraunces + Instrument Serif (display) over Inter (body)
- Every hardcoded Aceternity hex replaced with `var(--rose)` / `var(--rose-light)` / `var(--rose-dark)` — no leaked library DNA
- `MotionConfig reducedMotion="user"` so motion never overwhelms

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
pnpm build
pnpm start
```

## Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- Aceternity UI components (Spotlight, TextGenerateEffect, BackgroundGradient, HoverEffect, TracingBeam)
- Motion (motion/react) v12
- shadcn/ui primitives

## Context

This page was created as part of a competitive landing-page bake-off for the SYR product. It won Round 2 before being demoted in later rounds. The "How It Works" TracingBeam section was mined directly into the final shipped page.

See `PORTFOLIO.md` and `LANDING_NOTES.md` for full design notes and bake-off verdict.
