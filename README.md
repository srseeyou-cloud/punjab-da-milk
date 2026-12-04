# Punjab Da Milk website

Working with an AI tool (Claude, Codex, Antigravity)? Start with [AGENTS.md](AGENTS.md) and [docs/WORKLOG.md](docs/WORKLOG.md).

Next.js 15 + Tailwind CSS 3 + Lucide icons. One page, fully responsive, built mobile-first.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run preview    # rebuilds preview/index.html (single-file preview)
```

## Where things live

| What | File |
| --- | --- |
| Brand name, phone, address, map link, rating, socials | `lib/brand.ts` |
| Prices, products, lab batches, testimonials, FAQs, pin codes | `lib/data.ts` |
| Colours and fonts | `tailwind.config.ts`, `app/layout.tsx` |
| Sections | `components/` (order is set in `components/Site.tsx`) |

To rename the brand, change `name` and `batchPrefix` in `lib/brand.ts`. Nothing else needs editing.

## Replace before launch (all placeholders)

**lib/brand.ts**
- `email` (hello@punjabdamilk.com is set, but needs a mailbox: Zoho Mail free plan or Google Workspace)
- `rating` and `families` ("4.9/5 by 10,000+ families", also shown in the trust counters): only show real numbers
- `social` links (empty ones are hidden in the footer)

**lib/data.ts**
- Paneer, dahi and lassi prices, bottle deposits, fat % (milk and ghee prices are real since 2026-12-04)
- `images` and product `image`: some are still Unsplash stock photos. Real photos go in `public/images/`
- `batches`: demo lab reports. The batch-trace section is switched off (removed from `components/Site.tsx` on 2026-12-04); only bring it back with real lab reports
- `testimonials`: invented names and quotes. Replace with real customers (with permission). The nutritionist quote must come from a real professional
- `deliveryAreas`: Jalandhar areas from the flyer; add new ones here
- `journey` and FAQ answers: check timings (4:00 AM milking, 4:20 AM chilling) and claims match how the farm really works

**Claims to confirm with a food-law adviser**
- "hormone-free", "A2", "zero-touch milking" (lab-test and FSSAI claims were removed from the site on 2026-12-04 at Sourav's request)
- Selling raw (unpasteurised) milk: the site tells customers to boil it; check FSSAI rules for your licence category

**Not built yet**
- Video testimonials (the cards show a play button but no video)
- Checkout / payments: all CTAs open WhatsApp with a pre-filled message
