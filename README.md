# Kasa Café website

A static website built with Astro. Design notes are in `docs/superpowers/specs/`.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` creates the finished site in `dist/`.

## Change the content

Everything you are likely to edit is in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | Address, email, Instagram, opening hours, newsletter link |
| `pricing.ts` | Every price. The pricing section and the estimator both read from here |
| `menu.ts` | The café menu, including dietary tags (VG, PB, H, LG, SF, NEW) |
| `events.ts` | Areas of the space, event types, brand collaborations, booking steps, FAQs |
| `proof.ts` | Client logos on the "Join our community" wall, testimonials and past events |

## Photos, video and logo

Photos live in `public/images/site/` as web-sized WebP files (an 800px and a 1600px version of
each), listed in `src/data/photos.json`. `src/data/photos.ts` gives each one its description
for screen readers and, where needed, which part to keep when it's cropped to a shape.

Every image slot on the site names its photo with `photo="..."`. If a photo isn't listed in
`photos.ts`, the slot shows a labelled placeholder instead, so a missing photo never breaks a page.

To add or replace a photo: make the 800 and 1600 versions (any longest-side size works),
put them in `public/images/site/`, add them to `photos.json`, and add a line to `photos.ts`.
Or send the photo and ask.

The checklist of photos still needed is `IMAGES-NEEDED.md`.

## Client logos

The "Join our community" wall on the homepage lists the brands in `src/data/proof.ts`.
Original logo files are in `public/images/clients/`; the site uses trimmed, smaller copies
in `public/images/clients/site/`. To add a brand, put a trimmed logo (light artwork on a
transparent background, as the wall is dark green) in that folder and add a line to `clients`.

## Testimonials and past events

These show as placeholders while you preview, and are hidden on the live site.
When you have real ones, add them in `src/data/proof.ts` and set `ready: true`.

## Booking page

`src/pages/booking.astro` is a placeholder. Every "Book an event" button points to `/booking`.

## Contact form

Enquiries from the Contact page are sent by Formspree to the inbox you signed up with
(form address in `formEndpoint` in `src/data/site.ts`). The free plan covers 50 a month;
you can see every enquiry and change the receiving address at formspree.io.
If Formspree can't be reached, the page tells the visitor to email events@kasacafelondon.com.

## Hosting

Live at https://www.kasacafelondon.com (kasacafelondon.com redirects to www). The domain is
registered with Wix and its settings are managed there: the website address and www point to
Vercel, while the email (Google Workspace) records are unchanged.

The site is hosted on Vercel. Every push to the `main` branch on GitHub publishes a new version.
Preview deployments show the placeholder testimonials, logos and past events; the live site hides them.

`vercel.json` redirects the old Wix site's page addresses (such as `/book-online` and
`/menus`) to their new pages, so old links and search results keep working.

## Before going live

- Review the draft privacy page (`src/pages/privacy.astro`).
