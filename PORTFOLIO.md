# Aceternity · Warm

## Inspiration
Built on [Aceternity UI](https://ui.aceternity.com) — a library best known for showpiece motion components (Spotlight, TracingBeam, BackgroundGradient, TextGenerateEffect). Aceternity's house style is "one cinematic moment per page", which lined up well with the SYR brief: a couple opening this page is anxious, so we wanted exactly one calm wow-moment — the hero — and then quiet narrative beats afterward. Wrapped in `MotionConfig reducedMotion="user"` so motion never overwhelms.

## Design choices
- Type pairing: Fraunces + Instrument Serif (display) + Geist (body) via `next/font`.
- Palette: rose tokens only — every hardcoded hex inside Aceternity components was swapped for `var(--rose)` / `var(--rose-light)` / `var(--rose-dark)`.
- Hero showpiece: Spotlight beam + TextGenerateEffect blur-in on the subhead — one moment, then calm.
- TracingBeam down the "How it works" section, with status-dot greens swapped to rose.
- BackgroundGradient halo around the Pro pricing card (rebranded from Aceternity's default teal/purple/yellow demo gradient).
- HoverEffect cards for the "What SYR is for" use cases.
- Auth-aware CTA via `useAuthState`.

## What works
- Hero reveal is genuinely arresting without being noisy — Spotlight + blur-in subhead is the strongest moment in the bake-off.
- TracingBeam genuinely earns its spot in "How it works" — the vertical thread visualizes the three-step journey.
- Token discipline: every demo hex was replaced; nothing leaks teal-purple Aceternity DNA into the brand.

## What doesn't
- Outside the hero and TracingBeam, the page doesn't have a strong identity — the rest of the sections feel under-designed compared to those two big moments.
- HoverEffect cards (use cases) feel generic — they're a stock Aceternity pattern that doesn't add meaning.
- Pricing's BackgroundGradient halo is pretty but slightly distracting given the intent of the section.
- Risk: heavy motion library footprint for limited surface area.

## Verdict in the bake-off
Round 2 winner, then DEMOTED in later rounds. Only the "How It Works" section (TracingBeam thread, status dots, narrative copy flow) survives — that part is mined directly into the final shipped page. The hero Spotlight moment was tempting but ultimately freeform-W's hero won the head-to-head.
