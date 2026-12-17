import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { CTABand } from "@/components/CTABand";
import { ProjectCardCompact } from "@/components/ProjectCard";
import { Eyebrow, Section, SectionHeading } from "@/components/Section";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { processSteps, projects, services, stats } from "@/lib/content";
import { rebuildTiers, repair, repairPriceNow, pilotOpen, usd } from "@/lib/pricing";
import { site } from "@/lib/site";
import { GingerbreadPeek, SnowCap, Snowflake } from "@/components/holiday/Decorations";

function Hero() {
  return (
    <section className="band wash-hero relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
      <div
        className="grid-lines-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_right,black,transparent_68%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid items-center gap-14 xl:grid-cols-[1.22fr_0.78fr] xl:gap-14">
          <div className="reveal">
            <Eyebrow tone="light">
              {site.holiday ? (
                <Snowflake className="h-3.5 w-3.5 text-mint-200" />
              ) : null}
              Web design · Greensboro, NC
            </Eyebrow>
            {/* Two-tone emphasis: the setup carries in white, the payoff in
                mint. Both sit well above the 3:1 large-text bar on the band. */}
            <h1 className="mt-5 text-[clamp(2.4rem,1.5rem+3.4vw,3.6rem)] text-white">
              Websites that make small businesses{" "}
              <span className="text-mint-300">impossible to scroll past</span>
            </h1>
            <p className="mt-7 max-w-xl text-[1.1rem] text-mint-100">
              I design and build fast, modern sites for businesses in the Triad and
              beyond — with clear pricing, a real launch date, and no template
              recycled from someone else&apos;s brand.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="white" size="lg">
                Get a free quote
                <ArrowRightIcon className="h-[1.1rem] w-[1.1rem]" />
              </ButtonLink>
              <ButtonLink href="/portfolio" variant="outlineLight" size="lg">
                See recent work
              </ButtonLink>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.92rem] font-medium text-white">
              {["Fixed price, quoted upfront", "Live in about a week", "You own everything"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 text-mint-300" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <HeroVisual />
        </div>

        {/* Stat strip: hairline dividers rather than boxes, as in the reference.
            <dt> still precedes <dd> in the DOM; the order utilities only flip
            the visual stacking so the numerals align across the row. */}
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-white/20 pt-9 md:mt-20 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-white/20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <dt className="order-2 mt-2 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-mint-200">
                {stat.label}
              </dt>
              <dd className="order-1 text-[clamp(1.9rem,1.2rem+1.9vw,2.7rem)] font-extrabold tracking-tight text-white">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Abstract, brand-coloured stand-in for a real site screenshot. */
function HeroVisual() {
  return (
    <div
      className="reveal relative mx-auto w-full max-w-xl [animation-delay:120ms] xl:max-w-none"
      aria-hidden="true"
    >
      {site.holiday ? (
        <GingerbreadPeek className="pointer-events-none absolute -top-16 right-5 z-0 w-32 md:-top-[4.5rem] md:right-10 md:w-36" />
      ) : null}
      <div className="relative z-10 rounded-2xl border border-white/25 bg-white p-3">
        {site.holiday ? (
          <SnowCap className="pointer-events-none absolute inset-x-2 -top-2 h-4 w-[calc(100%-1rem)]" />
        ) : null}
        <div className="flex items-center gap-1.5 px-2 pb-3 pt-1">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-surface" />
        </div>
        <div className="overflow-hidden rounded-xl bg-teal-900 p-6">
          <span className="block h-2.5 w-16 rounded-full bg-mint-400" />
          <span className="mt-5 block h-4 w-4/5 rounded-full bg-white/85" />
          <span className="mt-2.5 block h-4 w-3/5 rounded-full bg-white/60" />
          <span className="mt-6 block h-9 w-32 rounded-full bg-mint-400" />
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg bg-white/10 p-3">
                <span className="block h-6 w-6 rounded-md bg-mint-300/70" />
                <span className="mt-3 block h-2 w-full rounded-full bg-white/40" />
                <span className="mt-1.5 block h-2 w-2/3 rounded-full bg-white/25" />
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

function ServicesPreview() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="What I do"
            title="Six services. One person. A quote form on every one."
            lead="Most shops start with a repair and add a care plan once it is live."
          />
          <Link
            href="/services"
            className="group mt-7 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-teal-700"
          >
            All six, with what each one covers
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* An editorial list rather than a card grid: the rows carry the
            headline fact for each service, so there is something to read. */}
        <ul className="divide-y divide-line border-y border-line">
          {services.slice(0, 4).map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className="group grid gap-2 py-6 transition-colors duration-200 hover:bg-surface/60 sm:grid-cols-[13rem_1fr] sm:gap-8"
              >
                <h3 className="text-[1.05rem] text-ink transition-colors duration-200 group-hover:text-teal-700">
                  {service.title}
                </h3>
                <p className="text-[0.95rem]">{service.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Process() {
  return (
    <Section tone="band">
      <SectionHeading
        eyebrow="How it works"
        title="Four steps, no mystery"
        lead="You always know what happens next, what it costs, and when it goes live."
        align="center"
        tone="light"
      />
      <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <li
            key={step.step}
            className="relative rounded-xl bg-white p-7 text-body"
          >
            <span className="text-[0.8rem] font-extrabold tracking-[0.16em] text-mint-700">
              {step.step}
            </span>
            <h3 className="mt-3 text-lg">{step.title}</h3>
            <p className="mt-2.5 text-[0.95rem]">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function WorkPreview() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Recent work"
          title="Sites doing real work for real businesses"
          lead="A few recent builds for small businesses around the Triad."
        />
        <Link
          href="/portfolio"
          className="group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-teal-700"
        >
          View portfolio
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((project) => (
          <li key={project.slug}>
            <ProjectCardCompact project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function PricingPreview() {
  return (
    <Section tone="surface">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <SectionHeading
          eyebrow="Pricing"
          title="Start by plugging the leak"
          lead="Most sites do not need replacing. They need the quote form to work. That is a fixed price, published up front, and you only pay if it works."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/pricing"
            className="group rounded-xl border border-teal-700 bg-teal-900 p-6 text-teal-100 transition-colors duration-150 hover:border-mint-400"
          >
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-mint-300">
              {repair.name}
            </p>
            <p className="mt-3 flex items-baseline gap-2">
              {pilotOpen ? (
                <span className="text-[0.95rem] font-semibold text-teal-300 line-through decoration-teal-500 decoration-2">
                  {usd(repair.listPrice)}
                </span>
              ) : null}
              <span className="text-2xl font-extrabold tracking-tight text-white">
                {usd(repairPriceNow)}
              </span>
            </p>
            <p className="mt-1 text-[0.8rem] text-teal-300">
              {pilotOpen
                ? `${repair.pilotSpotsRemaining} of ${repair.pilotTotalSpots} pilot spots left`
                : "one-time"}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-mint-300">
              See what gets fixed
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            href="/pricing"
            className="group rounded-xl border border-line bg-white p-6 transition-colors duration-150 hover:border-teal-400"
          >
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-teal-600">
              Full rebuild
            </p>
            <p className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
              from {usd(rebuildTiers[0].price)}
            </p>
            <p className="mt-1 text-[0.8rem] text-subtle">
              {rebuildTiers.length} tiers · you own the code
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-teal-700">
              Compare tiers
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Process />
      <WorkPreview />
      <PricingPreview />
      <CTABand />
    </>
  );
}
