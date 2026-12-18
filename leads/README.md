# 336 Sites lead finder

A private app for finding local businesses that need a website, checking
whether each phone number is a **mobile** (you can text it) or a **landline**,
and logging every text and reply.

It's a separate Next.js app from the marketing site, so it deploys on its own
and none of its keys go near the public site.

## What it does

1. **Search.** Type a kind of business and a city ("roofers", "Greensboro, NC").
   Google Places returns up to 60 businesses.
2. **Score.** Each website gets checked:
   | Score | Badge | Meaning |
   | --- | --- | --- |
   | 3 | No website / Dead Google site | Easiest sale |
   | 2 | Facebook only / Social page only | "Own your customers" pitch |
   | 1 | No HTTPS / Not mobile-friendly / Site didn't load | Redesign pitch |
   | 0 | Has a working site | Low priority |
3. **Line type.** A Twilio Lookup labels each number Mobile, VoIP (maybe),
   Landline, Toll-free or Unknown. Each number is looked up once, then cached.
4. **Text.** Results default to mobile numbers only. Tap **Text** to see an
   opener written for that lead's score. Edit it if you like, then tap
   **Open Messages and log it** to send it from your own phone. The text is saved
   and the lead moves to *Texted*.
5. **Track.** As replies come in, set the status: Replied, Interested,
   Not interested or Do not contact. The dashboard shows texts sent today,
   your reply rate, and anyone texted 3+ days ago with no reply logged.

**Do not contact** blocks the number everywhere: it's hidden from every
future search and can't be texted from the app.

## Setup

### 1. Database (Supabase, free tier)

1. Create a project at supabase.com.
2. Go to **Project Settings → Database → Connection string → Transaction pooler**
   and copy the URI (port 6543). Put your database password into it.

Any other Postgres works too.

### 2. Google Places key

1. Go to console.cloud.google.com, create a project, and enable billing.
2. Enable **Places API (New)**.
3. Under **Credentials**, create an API key and restrict it to the Places API.

Google bills per request. The app requests only the fields it uses. A 60-result
search makes 3 requests.

### 3. Twilio (line type only)

1. Sign up at twilio.com.
2. Copy the **Account SID** and **Auth Token** from the console.

Only the Lookup API is used, at about 1 cent per number. No texts are sent
through Twilio, so you don't need a Twilio phone number or A2P 10DLC
registration.

### 4. Run it

```bash
cd leads
cp .env.example .env.local   # then fill it in
npm install
npm run db:setup             # creates the tables; safe to re-run
npm run dev                  # http://localhost:3100
```

With no Google key set, the app runs in **demo mode**: fake businesses with
555-01xx numbers, clearly marked. Use it to try the flow, then delete the demo
leads with the button at the bottom of the dashboard.

If Google is set up but Twilio isn't, numbers show as **Not checked**. They are
never guessed. Add the Twilio keys and tap **Check them now** on a search.

### 5. Deploy (Vercel)

1. Import the repo as a **new** Vercel project.
2. Set **Root Directory** to `leads`.
3. Add every variable from `.env.example` under **Settings → Environment
   Variables**.

Keep it separate from the marketing site's project.

## Editing the openers

The openers live in `src/lib/templates.ts`, one per score. Keep the
"Reply STOP" line.

## Texting rules: read this

A **Mobile** badge means a text will be delivered. It does **not** mean you're
allowed to send it. Cold texts to cell numbers can fall under the federal TCPA,
the National Do Not Call Registry, and North Carolina's telephone solicitation
law (N.C.G.S. §75-102), even when the phone belongs to a business. The app
helps by sending one text at a time from your own phone, putting an opt-out line
in every opener, enforcing Do not contact, and keeping a log of every message.
Before sending at volume, check with a lawyer or a TCPA compliance guide.

## Code map

```
db/schema.sql           Tables. Apply with npm run db:setup
src/proxy.ts            Password gate on every page
src/lib/search.ts       Runs a search: places → site check → line types → save
src/lib/places.ts       Google Places Text Search
src/lib/lookup.ts       Twilio line-type lookup
src/lib/siteCheck.ts    Website scoring
src/lib/templates.ts    Text openers
src/lib/demo.ts         Fake data for demo mode
src/app/actions.ts      Search, log text, change status, notes
tests/                  npm test
```
