---
version: "alpha"
name: "2026 GenAI FDE Wrapped — Kinetic Arcade (M3 Expressive)"
description: "Material 3 Expressive Kinetic Arcade design system for a 12-card Spotify Wrapped–style data story for GenAI Forward Deployed Engineers, blending Discord Checkpoint badges, YouTube Recap interactive reveals, and Emil Kowalski motion engineering."
---

# 2026 GenAI FDE Wrapped — Design System

## Overview

**Kinetic Arcade** turns 2026 GenAI engineering telemetry into a tactile, punchy, one-takeaway-per-screen story. Built on **Google Material 3 Expressive** and inspired by **Discord Checkpoint** (bold geometric color-blocking and collectible archetype badges) and **YouTube Recap** (interactive guess-before-reveal state machines), it balances high-energy room presentation appeal with zero-slop engineering restraint:

- **One hero insight + one punchline per card.** Every supporting citation lives in an on-demand **Receipts** drawer so primary screens stay breathable and scannable in under five seconds.
- **Act-driven tonal color-blocking.** Five acts shift container palettes cohesively while keeping high contrast for dark-room projection and mobile reading.
- **Interruptible, GPU-only motion.** Spatial springs handle playful reveals and shape tension, while UI controls stay snappy (`< 300ms`, `ease-out`), keyboard navigation stays instant, and layout properties are never animated.

## Colors

Each of the five narrative acts uses a high-contrast dark surface anchored by vivid M3 Expressive primary, secondary, and tertiary container accents. All text pairs meet WCAG AA contrast.

- **Forest Arcade (`act1` / `act3`):** Deep forest surface (`#0D1F16`) paired with electric acid chartreuse (`#D9FF54`) for primary hero stats and soft lavender (`#D0BCFF`) for secondary contrast badges.
- **Obsidian Violet (`act2`):** Deep obsidian-plum (`#141024`) with vivid violet (`#D0BCFF`) and coral-peach (`#FFB4A9`) for economic reversals and cost traps.
- **Espresso Amber (`act4`):** Deep espresso charcoal (`#1C1410`) with warm tangerine (`#FFB77C`) and electric mint (`#7BF1A8`) for bottlenecks and reliability gaps.
- **Cobalt Climax (`act5`):** Deep midnight indigo (`#0E1528`) with cyan-ice (`#7CE8FF`) and acid chartreuse (`#D9FF54`) for the interactive FDE Archetype Quiz and collectible badge reveal.

```yaml
colors:
  primary: "#D9FF54"
  on-primary: "#0D1F16"
  secondary: "#D0BCFF"
  on-secondary: "#1D1133"
  tertiary: "#FFB77C"
  on-tertiary: "#2B1405"
  mint: "#7BF1A8"
  coral: "#FFB4A9"
  cyan: "#7CE8FF"
  error: "#FF6B6B"
  dark:
    surface: "#0A0E12"
    on-surface: "#F2F6F0"
    surface-container-low: "#0D1F16"
    surface-container: "#163022"
    surface-container-high: "#204431"
    outline: "rgba(255, 255, 255, 0.14)"
```

## Typography

Expressive visual hierarchy uses two families. Bold geometric display type (**Space Grotesk**) carries headlines and numeric readouts. UI copy, axis captions, chips, option letters, and receipts stay in **Plus Jakarta Sans**. Stats use slight negative tracking and each face's default proportional lining figures, so the numeral 1 stays a plain geometric stem.

```yaml
typography:
  display-hero:
    fontFamily: "Space Grotesk"
    fontSize: "72px"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  label-caps:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.04em"
  stat:
    fontFamily: "Space Grotesk"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
```

## Layout

Designed mobile-native first inside a centered `9:15` story stage (`max-w-[440px]`, `100dvh` safe framing) on desktop with full-bleed responsive ergonomics on mobile. A floating M3 Expressive toolbar sits below/beside the stage for **Prev / Next**, **Table of Contents (Act Jumper)**, **Receipts**, and **Presenter Shortcuts** (`←` `→`, `1–9`, `R`, `M`).

```yaml
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  stage-padding: "24px"
  stage-max-width: "440px"
```

## Elevation & Depth

Depth relies on **M3 Tonal Surface Stepping** (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) and crisp structural strokes rather than blurred drop shadows. Interactive overlays (Receipts drawer, Table of Contents sheet) dim the backdrop cleanly and lift onto high-contrast tonal surfaces.

## Shapes

Inspired by Google's M3 Expressive 35-shape vocabulary, **shape contrast directs attention**:

- **Story stage & data cards:** Generous `28px`–`32px` rounded frames.
- **Hero metric containers:** Distinct geometric silhouettes—**12-point starbursts** (`StarburstShape`), **scalloped seals** (`ScallopShape`), **rounded-diamond squircles**—used exclusively for the single hero stat or Archetype badge.
- **Tactile state changes:** Quiz options and toggle pills stay on consistent radii (`rounded-2xl` / `rounded-full`) and transition cleanly via color, border, and `scale(0.97)` press feedback.

```yaml
rounded:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  full: "9999px"
```

## Motion & Micro-interaction

Combines **Material 3 Expressive physics** (Spatial vs. Effects) with **Emil Kowalski's design engineering rules**:

1. **GPU-only properties:** Animate only `transform`, `opacity`, and `clip-path`. Charts animate horizontal/vertical fill via `transform: scaleX()` / `scaleY()` from a pinned origin—never `width` or `height`.
2. **Never scale from zero:** All entrances begin at `scale(0.94)` + `opacity: 0` (never `scale(0)`).
3. **Never use `ease-in` on UI:** UI controls use strong custom `ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) under `300ms`. Drawers/sheets use `--ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`).
4. **Interruptible springs for expressive beats:** Interactive card transitions, quiz selections, and badge reveals use `motion/react` velocity-preserving springs (`duration: 0.45, bounce: 0.22`).
5. **Instant keyboard navigation:** Pressing arrow keys or number shortcuts (`1–12`) swaps slides with zero artificial entrance delay so presenters never fight sluggish transitions.
6. **Tactile press & touch hygiene:** Pressable controls scale to `0.97` on `:active`. Hover transforms are gated behind `@media (hover: hover) and (pointer: fine)`.
7. **No infinite decorative loops:** Shapes rotate or morph purposefully on interaction/card arrival rather than spinning endlessly.
8. **Reduced motion:** Honor `prefers-reduced-motion` by removing transform translations while keeping opacity/color clarity.

```yaml
motion:
  button-press:
    duration: "140ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  state-change:
    duration: "220ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  drawer-enter:
    duration: "320ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.32, 0.72, 0, 1)"
  expressive-spatial:
    duration: "450ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.34, 1.45, 0.64, 1)"
```

## Voice & Content Strategy

- **Audience:** GenAI Forward Deployed Engineers—zero hype, zero fluff, allergic to marketing claims.
- **Format:** Punchy headline (`3–6` words), one oversized verified metric, one tight architectural visual, and one sharp interpretive punchline (`<= 22` words).
- **Receipts:** Every claim is backed by a primary source, sample size/scope, and caveat inside the card's expandable Receipts sheet.

## Components

- **Story Progress Rail:** 12 segmented M3 Expressive pills across the top edge (`scaleX` fill) doubling as quick-jump indicators.
- **Tactile Action Pill (`button-primary`):** High-contrast pill button (`#D9FF54` on dark) with `scale(0.97)` press feedback and `touch-action: manipulation`.
- **Interactive Myth Flip / Guess Prompt:** Tap-to-reveal inline card (e.g., Card 3 Shapley breakdown, Card 9 multi-agent test) turning passive stats into active prediction moments.
- **Receipts Bottom Sheet:** Origin-independent bottom drawer (`--ease-drawer`) surfacing primary URLs, sample methodology, and caveats on tap or `[R]`.
- **Archetype Quiz & Collectible Badge:** 4-question flow resolving into 1 of 4 sculpted M3 badge cards with a Presenter "View All 4 Archetypes" switcher and clipboard share summary.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  story-card:
    backgroundColor: "{colors.dark.surface-container-low}"
    textColor: "{colors.dark.on-surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.stage-padding}"
```

## Do's and Don'ts

- **Do** keep one hero takeaway per card and move nuances/citations to Receipts.
- **Do** animate bar fills with `transform: scaleX()`.
- **Do** gate hover effects behind `@media (hover: hover) and (pointer: fine)`.
- **Don't** animate `width`, `height`, `padding`, `margin`, or start entrances at `scale(0)`.
- **Don't** add `ease-in` curves or slow entrance delays on keyboard shortcuts.
- **Don't** stuff 4+ metrics, paragraphs, or endless decorative spinning badges onto one screen.
- **Don't** wrap visuals, kickers, footers, or takeaways in nested bordered boxes or pills—let the tonal story stage serve as the single unboxed frame, keeping navigation and Receipts outside the card.
- **Don't** use a monospace face, or `tabular-nums`, for labels, axis captions, receipts, or stats. The tabular 1 grows a foot and reads as a terminal glyph. Numerals belong in Space Grotesk; everything else belongs in Plus Jakarta Sans.
