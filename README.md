# 336 Sites

Marketing site for **336 Sites** — a web development business in Greensboro, NC
serving small businesses across the Triad and remotely.

Built with Next.js (App Router), Tailwind CSS v4 and TypeScript. Every page is
statically rendered, so it deploys anywhere and loads fast on a phone.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure

```
src/
  app/
    layout.tsx        Root layout: fonts, metadata, JSON-LD, header/footer
    page.tsx          Home
    services/         Services
    portfolio/        Portfolio
    pricing/          Repair, rebuilds, care plans, add-on, FAQ
    contact/          Contact form and details
    globals.css       Design tokens (colours, type, radii, shadows)
    sitemap.ts        /sitemap.xml
    robots.ts         /robots.txt
    icon.svg          Favicon (placeholder mark)
  components/         Header, Footer, Button, cards, form, icons…
  lib/
    site.ts           Business details — phone, email, hours, socials
    content.ts        Services, portfolio, FAQs, process steps
    pricing.ts        Every price, package and Stripe link — single source
```

## Design system

Defined once in `src/app/globals.css` under `@theme`, then used as Tailwind
utilities (`bg-teal-700`, `text-mint-500`, `border-line`, …).

| Token group | Notes |
| --- | --- |
| `teal-50…950` | Deep teal brand colour. `teal-700` (`#084a44`) is the primary. |
| `mint-50…600` | Mint accent. Used for highlights and CTAs on dark backgrounds. |
| `ink` / `body` / `subtle` | Text colours, warmed slightly toward the brand hue. |
| `line` / `surface` | Borders and the soft off-white section background. |
| Type | Plus Jakarta Sans, loaded via `next/font` (no layout shift). |

Accessibility rules baked in: 44px minimum touch targets, visible focus rings,
4.5:1 text contrast, and `prefers-reduced-motion` honoured globally.

## Before launch — things to replace

Everything below is a deliberate placeholder.

1. **`src/lib/site.ts`** — email, social URLs and `url` (the live domain). The
   phone number here is real; everything is read from this one file, so the
   header, footer, contact page and both CTA bands stay in sync.
2. **Logo** — `src/components/Logo.tsx` (`LogoMark`) and `src/app/icon.svg`
   both hold a simple placeholder mark.
3. **Portfolio** — `projects` in `src/lib/content.ts`. Names, blurbs and
   results are invented. The thumbnails are generated placeholders; swap
   `Thumbnail` in `src/components/ProjectCard.tsx` for `next/image`
   screenshots when you have them.
4. **Pricing** — all real. Everything lives in `src/lib/pricing.ts`; see
   [Pricing and checkout](#pricing-and-checkout) below.
5. **Testimonial** — the quote on the home page (`Testimonial` in
   `src/app/page.tsx`) is marked as a placeholder on the page itself.
6. **Client logos** — the "Trusted by" strip on the home page uses
   `ClientLogoPlaceholder`.

## Pricing and checkout

Every price on the site comes from `src/lib/pricing.ts`. Nothing else
hardcodes one — the pricing page, the home teaser, the contact form's budget
bands and the JSON-LD `offers` all read from it.

| Offer | Price |
| --- | --- |
| 48-Hour Lead Leak Repair | $599 list, $399 pilot for the first 3 shops |
| Rebuild — Starter / Standard / Pro | $1,200 / $1,600 / $2,000 |
| Care plans — Watch / Protect / Growth | $99 / $199 / $349 a month |
| Missed-Call Text-Back add-on | $349 one-time plus carrier fees |

Two fields you will edit often:

- `repair.pilotSpotsRemaining` — count it down as pilot shops book. At `0`
  the strike-through pilot price disappears and the list price takes over
  everywhere, with no other edits.
- `carePlans[].comingSoon` — Growth is flagged, so its card shows "Coming
  soon" and a waitlist CTA instead of a buy button.

### Stripe Payment Links

`checkoutLinks` maps each offer to a `STRIPE_LINK_*` environment variable,
listed in `.env.example`. They are read in server components only, so nothing
reaches the browser beyond the rendered href.

Any offer without a link falls back to **Book your free audit** pointing at
`/contact`, so the page is fully usable with none of them set. No Stripe
resources are created by this repo.

## Contact form

Submissions POST to Formspree (`FORM_ENDPOINT` at the top of
`src/components/ContactForm.tsx`), which emails them on. A hidden `_gotcha`
field catches bots. Clear `FORM_ENDPOINT` to fall back to opening the
visitor's email client with the message pre-filled.

## Lead finder

`leads/` holds a separate, password-protected app for finding and texting
leads. See [leads/README.md](leads/README.md). It has its own `package.json`
and deploys as its own Vercel project (Root Directory: `leads`).

## Deploying

The site is fully static, so any of these work:

- **Vercel / Netlify** — import the repo, no configuration needed.
- **Static host** — add `output: "export"` to `next.config.ts`, run
  `npm run build`, and upload `out/`.

Point the custom domain at the host, then update `site.url` in
`src/lib/site.ts` so metadata, `sitemap.xml` and `robots.txt` use it.
