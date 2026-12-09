# Pandey Dhaba — Restaurant Website

A fast, mobile-first, "Indian truck-art dhaba" website built with React 18, Vite, TypeScript, Tailwind CSS, and Framer Motion. Customers browse the menu, add items to their cart, and send their formatted order directly to the restaurant's WhatsApp — no backend or database required.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
- Main website: `/`
- QR Table Menu (minimal view): `/menu`

## Customizing for a New Restaurant

All content lives in `src/data/` — you do not need to edit any UI components:

1. **Restaurant Details & WhatsApp Number**: Edit `src/data/restaurant.ts`
   - Change `name`, `tagline`, `address`, `phone`, `openingHours`, and `googleMapsLink`.
   - Set `whatsappNumber` in `"91XXXXXXXXXX"` format (country code + 10-digit number, no `+` or spaces).
2. **Menu Categories & Items**: Edit `src/data/menu.ts`
   - Add, remove, or update items, prices, veg/non-veg flags, tags (`Bestseller` / `Teekha`), and image URLs.
3. **Reviews**: Edit `src/data/reviews.ts`

## Build & Deploy (Free on Netlify / Vercel)

```bash
npm run build
```

- **Vercel**: Push to GitHub and import the repository in Vercel. Framework preset: **Vite**, build command: `npm run build`, output directory: `dist`.
- **Netlify**: Drag and drop the `dist/` folder in Netlify Drop, or connect your GitHub repo with build command `npm run build` and publish directory `dist`.
