# Car Winz Car Care — Website

Premium, 3D-animated single-page website for **Car Winz Car Care** (*"Redefining Luxury"*) in Natham, Dindigul.

## Tech Stack
- React + Vite + Tailwind CSS v4
- Three.js (`@react-three/fiber`, `@react-three/drei`)
- Framer Motion + GSAP (`ScrollTrigger`) + Lenis Smooth Scroll
- Lucide Icons

## Quick Start
```bash
npm install
npm run dev
```

## How to Edit Content
All business details, prices, services, stats, FAQs, and customer reviews are stored in a single file:
- **`src/data.js`**

### Common Edits in `src/data.js`:
1. **Sunday Timing / Google Maps Link**: Update `BUSINESS_INFO.sundayTiming`, `BUSINESS_INFO.googleMapsLink`, and `BUSINESS_INFO.googleMapsEmbedUrl`.
2. **Stats**: Update `STATS` (Happy Customers, Cars Serviced, Years of Excellence).
3. **Pricing**: Update `PRICING_PLANS` (`sedanPrice`, `suvPrice`, `features`).
4. **Customer Reviews**: Replace the placeholder objects in `REVIEWS` with your real Justdial/Google reviews.
5. **Real Shop Photos**: Replace or add images inside `src/assets/` and update the imports at the top of `src/data.js`.

## Build for Production
```bash
npm run build
```
