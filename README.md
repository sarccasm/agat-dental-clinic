# AGAT Dental Clinic

React + TypeScript + Tailwind CSS v4 + Vite + Framer Motion + Lucide.

`npm ci` then `npm run dev`. Cloudflare Pages: build command `npm run build`, directory `dist`. Root Pages Functions in `functions/api/booking.ts`. Set the final origin in sitemap.xml, robots.txt and OG metadata. Google Search Console verification and GA4 ID can be provided at deployment.

## Content checks
The service list derives from AGAT's public business profile on List.in.ua (see src/content.ts); confirm with clinic before public use. No names, ratings, reviews, work cases, or actual clinic photos are fabricated. Generated editorial imagery is marked illustrative. Populate approved doctor, case, gallery, review and Instagram arrays in src/content.ts. Gallery lightbox and before/after controls activate with content. Confirm official logo, operating hours, permission to use photos, and latest services.

## Booking
Site preview is private and online submission intentionally disabled. To activate on Cloudflare Pages, configure Cloudflare Turnstile and an authorized HTTPS webhook (e.g. an internal CRM), using secret environment variables listed in .env.example. Set VITE_BOOKING_ENABLED=true and VITE_TURNSTILE_SITE_KEY, deploy, test end-to-end and verify receipt. Add Cloudflare rate limiting to /api/booking and approve the clinic's privacy policy before public rollout. No personal data is persisted in the browser. Avoid transmitting medical details. Success appears only upon a successful backend receipt. Set GA4 ID only after adopting applicable consent configuration.
