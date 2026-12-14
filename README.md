# GenAI Wrapped 2026

An interactive, Spotify Wrapped–style data story on the engineering and architecture shifts in generative AI during 2026, built for forward deployed engineers.

Open the deck, move through the intro cover and twelve sourced cards, and finish with a short archetype quiz. The app runs as soon as dependencies are installed.

## Run locally

Requires Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |

## Stack

- Next.js 16 and React 19
- Tailwind CSS 4 and shadcn/ui
- Three.js shaders, one per slide
- motion for transitions
- Space Grotesk for display numerals, Plus Jakarta Sans for UI copy

## In this repo

- `src/` — the deck, card visuals, quiz, and shaders
- `research/` — the metric catalog, research brief, and storyboard, with sources
- `DESIGN.md` — the Kinetic Arcade design system
