# Landing — Aceternity W (Warm & Emotional)

Style: rose-led, soft halos, italic serif testimonials (Fraunces + Instrument Serif via `next/font`). One showpiece moment in the hero (Spotlight + TextGenerateEffect blur-in); calm, slow elsewhere. Wrapped in `MotionConfig reducedMotion="user"`. Auth-aware CTAs via `useAuthState`.

## Aceternity components installed (shadcn registry CLI)

| Component | Source | Used in | Token swaps |
|---|---|---|---|
| Spotlight | `https://ui.aceternity.com/registry/spotlight.json` | Hero (S1), Final CTA (S11) | `fill` prop set to `var(--rose)` / `var(--rose-light)`; added `--animate-spotlight` keyframes to `globals.css` |
| TextGenerateEffect | `https://ui.aceternity.com/registry/text-generate-effect.json` | Hero subhead blur-in | none (inherits text color via parent) |
| BackgroundGradient | `https://ui.aceternity.com/registry/background-gradient.json` | Pricing — Pro plan halo | swapped 4 hardcoded hex (`#00ccb1`, `#7b61ff`, `#ffc414`, `#1ca0fb`, `#141316`) → `var(--rose-light)` / `var(--rose)` / `var(--rose-dark)` / `var(--background)` |
| HoverEffect (card-hover-effect) | `https://ui.aceternity.com/registry/card-hover-effect.json` | Use cases (S5) | none — uses neutral classes that adapt |
| TracingBeam | `https://ui.aceternity.com/registry/tracing-beam.json` | How it works narrative (S4) | gradient stops `#18CCFC/#6344F5/#AE48FF` → `var(--rose-light)/var(--rose)/var(--rose-dark)`; status-dot greens (`#10b981/#059669`) → `var(--rose)/var(--rose-dark)` |

`motion@^12.38.0` installed. Build: `pnpm build` exits 0.
