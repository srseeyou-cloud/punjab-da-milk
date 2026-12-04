# Work log

Newest at the top. One entry per working session, by any person or AI tool.
Format: `YYYY-MM-DD · tool · branch` then what changed and what's left.

## 2026-10-16 · Claude · fix/launch-scan
- Launch scan: tested every button and form at 360–1440px (no errors, no sideways scroll).
- Fixed: missing favicon, added share image (`app/opengraph-image.tsx`), video cards no longer show a play button that did nothing, social icons hidden until real links are added, security headers, `npm run lint` (broken) replaced by `npm run typecheck`.
- **Left to do before launch:** real WhatsApp number, FSSAI, address, prices, reviews, lab data (all PLACEHOLDER in `lib/`). Netlify + DNS.

## 2026-10-16 · Claude · main
- Built the full one-page site (hero, plan calculator, products, purity promise, journey, batch tracer, reviews, FAQ, footer).
- Renamed brand to Punjab Da Milk, batch prefix PDM. Domain punjabdamilk.com set in `lib/brand.ts`, plus sitemap/robots.
- Added AGENTS.md / CLAUDE.md / GEMINI.md, CI build check, PR template.
- **Left to do:** replace every PLACEHOLDER (see README "Replace before launch"), set up Netlify + DNS, set up mailbox for hello@punjabdamilk.com.

## 2026-10-16 · Claude · docs/netlify-live
- First Netlify production deploy of `main` succeeded (Sourav's Netlify account, free plan). Every merge to `main` now auto-deploys.
- **Left to do:** connect punjabdamilk.com in Netlify Domain management + registrar DNS, replace PLACEHOLDERs (WhatsApp, FSSAI first).

## 2026-10-16 · Claude · feat/redesign
- Premium redesign on Sourav's brief: grass-green / butter-yellow palette (tokens in tailwind.config.ts), photo hero with new Hinglish headline, announcement bar "First Trial Pack FREE on 1st Monthly Subscription", trust counter cards (`TrustStats.tsx`), interactive 04:00–07:00 AM farm timeline, family-size slider in the plan calculator, product photos + quick-view subscribe popup (native `<dialog>`), lassi product, avatar review cards, new FAQ on delivery time, floating WhatsApp (desktop) and call button in the mobile bar.
- Photos are Unsplash URLs in `lib/data.ts`; `Photo.tsx` falls back to the SVG art if one fails to load.
- **Left to do:** real photos, WhatsApp/FSSAI/address/prices, real reviews (all still PLACEHOLDER).

## 2026-12-04 · Claude · content/prices-contact
- Real prices from Sourav: cow milk ₹75/L, A2 Sahiwal ₹120/L, buffalo ₹95/L, desi cow ghee ₹850, Sahiwal bilona ghee ₹1150 (per kg, confirmed by Sourav). Calculator now has 3 milk types.
- Real WhatsApp/call number +91 75082 44127 in `lib/brand.ts`.
- Real photos in `public/images/` (bottles, delivery scooter with number plate blurred, flyer). New `DeliveryAreas.tsx` section for Jalandhar areas; footer pin-code checker replaced by the area list.
- **Left to do:** FSSAI number, address, real reviews, family count.
- 2026-12-04 (Claude Code): moved WhatsApp order button to the left (desktop floating button + first in phone bottom bar), per Sourav.
- 2026-12-04 (Claude Code): real dairy address + Google Maps link in footer; removed FSSAI badge and all lab-test / lab-report claims (hero chip, 26+ tests, batch-trace section, taglines) per Sourav, to stay legally safe. Left: reviews, '10,000+ families', paneer/dahi/lassi prices.
