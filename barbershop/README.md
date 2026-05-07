# Manhattan Barbershop — Next.js

A clean, component-based barbershop landing page built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **lucide-react**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.js          # Root layout, fonts, metadata
  page.js            # Home page — composes all sections
  globals.css        # Tailwind + base styles
components/
  Navbar.js
  Hero.js
  ServiceIcons.js
  WhyChooseUs.js     # Includes Working Hours card
  Pricing.js
  WelcomeStudio.js
  ConsultationBanner.js
  Footer.js
```

Each section of the page is its own self-contained component, so you can rearrange,
swap, or remove sections from `app/page.js` easily.

## Notes

- Hero and section images are pulled from Unsplash. Replace the URLs in the
  components with your own assets when you're ready.
- The icons used in `ServiceIcons` are simple `lucide-react` icons. Swap them
  for any others (or your own SVGs) as needed.
- Colors live in `tailwind.config.js` under `theme.extend.colors` — `ink`
  (near-black) and `sand` (warm gold).
