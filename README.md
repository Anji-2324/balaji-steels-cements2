# Balaji Steels & Cements website
React + TypeScript + Tailwind + Framer Motion + Lucide.
Run: `npm install && npm run dev`   Deploy: `npm run build` (upload `dist/` to Netlify, Vercel or any static host).

Owner edits:
- Business details, hours, social links: `src/config/business.ts`
- Products and availability (`available: false` hides one), product photos: `src/data/products.ts`
- Brand logos (only genuine, permitted files): `src/data/brands.ts`
- Photos: put files in `public/images/` (`hero.jpg` is the hero background) and set `src` in the data/Gallery files.
