# Kushai Naturals — 3D React, Vite & Three.js Website

Interactive 3D web experience for **Kushai Naturals** (Jalgaon, Maharashtra), built with React 19, Vite, Tailwind CSS v4, Three.js, Framer Motion, and Lenis smooth scroll.

## Features
- **3D Interactive Hero (`src/components/HeroScene.tsx`):** Custom sculpted Three.js mangoes, honey drops, honeycomb hexes, red chillies, turmeric roots, and pollen particles orbiting a crisp 3D-framed honey showcase with drag-to-spin and tap burst interaction.
- **3D Product & Combo Cards (`src/components/Shop.tsx`):** Category filtering (`All`, `Fresh produce`, `Spices`, `Honey`), uncropped pouch/poster display for Pure Khandeshi Turmeric/Chilli & Amrapali Mango, plus fanned 3D photo stacks for kitchen combos.
- **WhatsApp Order Basket (`src/components/BasketDrawer.tsx`):** Add individual items or combos, adjust quantities, choose home delivery or Tagore Nagar pickup, and send one clean itemized WhatsApp enquiry to `+91 93569 66488`.
- **Multilingual (`EN | मराठी | हिन्दी`):** Instant switching across all sections (`src/translations.ts`).

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```

## Deployment
- **Vercel:** Configured automatically via `vercel.json` (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`).
- **Render Static Site:** Set Build Command to `npm install && npm run build` and Publish Directory to `dist`.

