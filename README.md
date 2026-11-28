# Pink Ice Cream — Commercial Ice Cream Supplier & Cold-Chain Logistics (Next.js + TypeScript)

B2B supplier website for a high-volume commercial ice cream manufacturer and cold-chain distributor, built with **Next.js (App Router)** and **TypeScript**.

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server** (port `3000`):
   ```bash
   npm run dev
   ```

3. **Type-check & build for production**:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

4. **Client Review Mode**:
   - Append `?review=1` to any route (e.g. `/?review=1` or `/capacity?review=1`) to display yellow `[sample – client to confirm]` review tags next to sample operational figures and placeholders.

---

## Project Structure

- `src/app/` — App Router pages:
  - `/` (`src/app/page.tsx`) — Home page with hero, live capacity counters, volume feasibility calculator, supply timeline, commercial verticals, product tabs, gallery lightbox, testimonials, and procurement FAQ
  - `/products` (`src/app/products/page.tsx`) — Retail & HORECA product collections with tier tabs and product detail modal
  - `/capacity` (`src/app/capacity/page.tsx`) — Factory capacity, animated cold-chain diagram, Pan-India hub coverage map, and fleet simulation calculator
  - `/about` (`src/app/about/page.tsx`) — Company heritage, 6-stage food safety protocol, lab standards, and growth milestones
  - `/contact` (`src/app/contact/page.tsx`) — Commercial Bulk RFQ form with volume calculator prefill, validation, and confetti celebration
  - `/cart` (`src/app/cart/page.tsx`) — Persisted commercial enquiry cart with quantity steppers
  - `/enquiry` (`src/app/enquiry/page.tsx`) — Retail & Bulk/HORECA enquiry submission form
  - `/thank-you` (`src/app/thank-you/page.tsx`) — Enquiry confirmation page with reference ID and submitted items summary
- `src/components/` — Reusable UI components (`Header`, `Footer`, `VolumeCalculator`, `ProductModal`, `Lightbox`, `WhatsAppDesk`, `QuoteDrawer`, `CountUpStat`)
- `src/context/EnquiryContext.tsx` — Client-side enquiry cart & quote list state persisted to `localStorage`
- `src/data/` — Typed configuration (`config.ts`), product catalog (`products.ts`), and page content (`content.ts`)
- `src/types/index.ts` — TypeScript interfaces
- `public/assets/` — Images and SVG dividers/maps

---

## Customization

- **Brand & Operational Config**: Edit `BRAND_NAME` and `CONFIG` in `src/data/config.ts` (including `whatsappNumber`, `fssaiNumber`, capacity figures, and contact details).
- **Product Catalogue**: Update `src/data/products.ts`.
