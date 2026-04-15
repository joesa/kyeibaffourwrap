# Baffour Wrap Studio

A complete Next.js App Router website for a premium car wrapping shop.

## What is included

- Multi-page Next.js app
- Tailwind CSS styling
- Home, Services, Portfolio, Fleet, Process, About, and Contact pages
- Working quote form powered by a local Next.js API route
- Local SVG visual assets so the app does not depend on third-party image hosts
- Responsive navigation and mobile CTA bar

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Customize the business details

Update the values in:

- `lib/site-data.ts`

That file contains the brand name, phone number, email, address, service cards, portfolio items, testimonials, FAQs, and process steps.

## Notes

- The quote form currently posts to `app/api/quote/route.ts`.
- The upload area is UI-only by default. Integrate your preferred uploader or storage service if you want real file uploads.
- All visuals are local SVG files stored in `/public`.


## Note
This revised export uses the same remote image URLs as the original canvas preview for closer visual parity.
