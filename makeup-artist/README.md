# Sofia Laurent — Makeup Artist

A clean makeup artist portfolio site built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **lucide-react**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Sections

- **PromoBar** — top announcement strip
- **Navbar** — split nav with centered wordmark, social icons
- **Hero** — single portrait, headline, **Book Now** + **View Services** CTAs
- **ServicesOverview** — 4-card grid for at-a-glance service browsing. Each card links to the matching detail block below.
- **ServicesAndPrices** — detailed price list. Every line item has its own thumbnail image. Each category has an anchor (`#bridal`, `#editorial`, `#occasion`, `#lessons`).
- **Portfolio** — filterable image grid of recent work
- **Footer** — studio info, inquiries, socials

## How users find services

Three entry points, all leading to the same detail blocks:
1. Click **Services** in the nav → jumps to the overview grid
2. Click **View Services** in the hero → jumps to the overview grid
3. Click any card in the overview grid → jumps to that service's detail block (e.g. `#bridal`)

## Structure

```
app/
  layout.js
  page.js
  globals.css
components/
  PromoBar.js
  Navbar.js
  Hero.js
  ServicesOverview.js     # 4-card overview
  ServiceCategory.js      # reusable detail block
  ServicesAndPrices.js    # uses ServiceCategory
  Portfolio.js
  Footer.js
```

## Theme

Defined in `tailwind.config.js`:
- `charcoal` (#1c1917)
- `champagne` (#d4b896)
- `nude` / `blush` / `warm` — warm backgrounds

Fonts via `next/font/google`: **Italiana** (display) + **Jost** (body).
