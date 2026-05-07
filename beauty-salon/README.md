# Beauty Salon — Services Page

A clean, component-based services page for a beauty salon, built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **lucide-react**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's included

- **PromoBar** — top discount banner
- **Navbar** — socials, nav links, lotus logo, cart/search
- **Hero** — full-width hero with "Book Now" call-to-action button
- **ServicesAndPrices** — five categories (Make up, Hair styling, Nail care, Cosmetology, SPA) with alternating image/text layout. Built from a reusable `ServiceCategory` component.
- **Shop** — interactive product grid with filter tabs
- **Footer** — branded footer with socials

## What was omitted (per request)

- Book appointment form section — replaced by the **Book Now** CTA in the hero.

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
  ServiceCategory.js     # reusable
  ServicesAndPrices.js
  Shop.js
  Footer.js
```

## Theming

Colors live in `tailwind.config.js`:
- `wine` — deep burgundy (#7a1f2b)
- `rose` — soft pink (#e8d3cf)
- `cream` — warm off-white (#f8efec)

Fonts are loaded via `next/font/google`: Cormorant Garamond (display) + Inter (body).
