/**
 * Marketing content: services, portfolio, process and FAQs.
 *
 * Every price lives in src/lib/pricing.ts — never hardcode one here.
 */

export type Service = {
  slug: string;
  icon: "layout" | "cart" | "search" | "wrench" | "pen" | "gauge";
  title: string;
  summary: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "small-business-websites",
    icon: "layout",
    title: "Small business websites",
    summary:
      "A complete, mobile-first site that explains what you do and makes it obvious how to hire you.",
    bullets: [
      "Custom design — no recycled templates",
      "Copywriting help for every page",
      "Contact forms, click-to-call and maps",
      "Quote form, spam filter and call bar on every build",
    ],
  },
  {
    slug: "redesigns",
    icon: "pen",
    title: "Redesigns & rescues",
    summary:
      "Already have a site that looks dated, loads slowly, or nobody can edit? I rebuild it on modern footing.",
    bullets: [
      "Keep your content and rankings, lose the clutter",
      "Faster load times on real phones",
      "Move off page builders that fight you",
      "Full content migration handled for you",
    ],
  },
  {
    slug: "local-seo",
    icon: "search",
    title: "Local SEO foundations",
    summary:
      "Show up when someone in the 336 searches for what you sell — the groundwork built into every site.",
    bullets: [
      "Google Business Profile setup and cleanup",
      "Location and service pages that rank",
      "Schema markup, sitemaps, fast Core Web Vitals",
      "Analytics so you can see what is working",
    ],
  },
  {
    slug: "ecommerce",
    icon: "cart",
    title: "Online stores & booking",
    summary:
      "Take payments, sell products, or let customers book a slot without a phone call.",
    bullets: [
      "Stripe or Shopify checkout",
      "Online scheduling and deposits",
      "Inventory and order notifications",
      "Training so you can run it yourself",
    ],
  },
  {
    slug: "care-plans",
    icon: "wrench",
    title: "Care & maintenance",
    summary:
      "Hosting, updates, backups and small edits handled monthly so your site never goes stale.",
    bullets: [
      "Managed hosting and SSL",
      "Monthly content edits included",
      "Security patches and off-site backups",
      "Uptime monitoring with real alerts",
    ],
  },
  {
    slug: "performance",
    icon: "gauge",
    title: "Speed & accessibility audits",
    summary:
      "A written report on what is costing you customers, with the fixes prioritised by impact.",
    bullets: [
      "Core Web Vitals on real devices",
      "WCAG 2.2 AA accessibility review",
      "Conversion and form drop-off review",
      "Fixed-price fix list, no retainer required",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  industry: string;
  year: string;
  blurb: string;
  scope: string[];
  /** Two brand colours used for the generated artwork when there is no shot. */
  swatch: [string, string];
  /** Real screenshot in /public. Omit to fall back to generated artwork. */
  image?: string;
  /** What the screenshot shows, for the alt text. */
  imageAlt?: string;
  /** Live URL, when the site is published. */
  url?: string;
};

/** Real clients. Add results here only once they are measured. */
export const projects: Project[] = [
  {
    slug: "larrys-lawn-care",
    name: "Larry's Lawn Care",
    industry: "Lawn & landscaping",
    year: "2025",
    blurb:
      "A call-first site for a small crew that keeps yards, gardens, fences and decks in order across the Piedmont — free estimates booked in person, not through a form maze.",
    scope: ["Website design", "Quote builder", "Local SEO"],
    swatch: ["#084a44", "#34d3a9"],
    image: "/portfolio/larrys-lawn-care.webp",
    imageAlt: "home page",
    url: "https://larrys-lawn-care.vercel.app",
  },
  {
    slug: "chris-cutz",
    name: "Chris Cutz",
    industry: "Barbershop",
    year: "2025",
    blurb:
      "An appointment-only barber with a flat price board and no upsell — every service line on the page starts a booking at that length.",
    scope: ["Website design", "Online booking", "Photo direction"],
    swatch: ["#042523", "#5be3bf"],
    image: "/portfolio/chris-cutz.webp",
    imageAlt: "home page",
    url: "https://chris-cutz-six.vercel.app",
  },
  {
    slug: "peters-powerwashing",
    name: "Peters Powerwashing",
    industry: "Exterior cleaning",
    year: "2024",
    blurb:
      "A dated three-page site rebuilt around before-and-after work, with the phone number in front of every visitor on every screen size.",
    scope: ["Website design", "Local SEO", "Call tracking"],
    swatch: ["#0b5f57", "#8cefd3"],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Free 20-minute call",
    body: "We talk about your business, your customers and what the site actually needs to do. No pitch deck, no pressure.",
  },
  {
    step: "02",
    title: "Fixed quote & timeline",
    body: "You get one page: scope, price and launch date. The number does not move unless you add something.",
  },
  {
    step: "03",
    title: "Design & build",
    body: "You see a real, clickable site early — not a static mockup — and we refine it together before anything ships.",
  },
  {
    step: "04",
    title: "Launch & hand-off",
    body: "I handle the domain, hosting and Google setup, then walk you through editing it yourself. Care plans optional.",
  },
];

export const faqs = [
  {
    q: "How long does a website take?",
    a: "A Lead Leak Repair is done within 48 hours of verified admin access. A full rebuild runs about two weeks from the day I have your content.",
  },
  {
    q: "Do I own the site when it is done?",
    a: "Yes. You own the domain, the hosting account and the code. There is no lock-in, and if you ever leave I hand over everything you need to take it elsewhere.",
  },
  {
    q: "What if I do not have photos or copy?",
    a: "That is normal. Rebuilds include copywriting help, and I can source licensed photography or point you to a local photographer. Nothing stalls because you are not a writer.",
  },
  {
    q: "Are there hidden fees?",
    a: "No. The repair is paid in full up front; rebuilds are 50% deposit and 50% before DNS cutover. Your domain and hosting are billed to you directly, because you own both. Care plans are monthly and you can cancel any time.",
  },
  {
    q: "Can you work with businesses outside Greensboro?",
    a: "Absolutely. I am based in the Triad and happy to meet in person locally, but most of the work is remote and I have clients well outside the 336.",
  },
  {
    q: "What do you need from me to start?",
    a: "A short call, a rough idea of the pages you want, and whatever content you already have. I handle the rest and chase you for anything missing.",
  },
];

export const stats = [
  { value: "1 week", label: "Typical launch time" },
  { value: "100%", label: "Custom, no templates" },
  { value: "336", label: "Local to the Triad" },
  { value: "0", label: "Long-term contracts" },
];
