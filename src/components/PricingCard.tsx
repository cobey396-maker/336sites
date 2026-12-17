import { ButtonLink } from "@/components/Button";
import { CheckIcon } from "@/components/Icons";
import { site } from "@/lib/site";
import { SnowCap } from "@/components/holiday/Decorations";
import {
  addOns,
  carePlans,
  ctaFor,
  rebuildTerms,
  rebuildTiers,
  repair,
  repairPriceNow,
  pilotOpen,
  usd,
  type AddOn,
  type CarePlan,
  type RebuildTier,
} from "@/lib/pricing";

/* ---------------------------------------------------------------- repair */

/** The headline offer. Wide, dark card so it reads first on the page. */
export function RepairCard() {
  const cta = ctaFor(
    pilotOpen ? "repair-pilot" : "repair-list",
    `Book the repair — ${usd(repairPriceNow)}`,
  );

  return (
    <article className="relative overflow-hidden rounded-2xl bg-teal-900 p-7 text-teal-100 shadow-[var(--shadow-lift)] md:p-10">
      {site.holiday ? (
        <span
          className="pointer-events-none absolute inset-x-0 -top-px h-4 overflow-hidden rounded-t-2xl"
          aria-hidden="true"
        >
          <SnowCap className="h-full w-full" />
        </span>
      ) : null}

      <div className="grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          {pilotOpen ? (
            <span className="inline-flex rounded-full bg-mint-400 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-teal-900">
              {repair.pilotSpotsRemaining} of {repair.pilotTotalSpots} pilot spots left
            </span>
          ) : null}

          <h2 className="mt-5 text-[clamp(1.6rem,1.2rem+1.6vw,2.25rem)] text-white">
            {repair.name}
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] text-teal-100">{repair.summary}</p>

          <p className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {pilotOpen ? (
              <span className="text-[1.15rem] font-semibold text-teal-300 line-through decoration-teal-500 decoration-2">
                {usd(repair.listPrice)}
              </span>
            ) : null}
            <span className="text-[2.6rem] font-extrabold tracking-tight text-white">
              {usd(repairPriceNow)}
            </span>
            <span className="text-[0.9rem] text-teal-300">
              {pilotOpen ? "pilot price" : "one-time"}
            </span>
          </p>
          <p className="mt-1.5 text-[0.9rem] text-teal-300">{repair.payment}</p>

          {pilotOpen ? (
            <p className="mt-4 max-w-md text-[0.92rem] text-teal-200">
              Pilot shops give {repair.pilotTerms[0].toLowerCase()} and{" "}
              {repair.pilotTerms[1].toLowerCase()}.
            </p>
          ) : null}
        </div>

        <div>
          <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-mint-300">
            What gets fixed
          </h3>
          <ul className="mt-5 space-y-3">
            {repair.includes.map((item) => (
              <li key={item} className="flex gap-3 text-[0.97rem]">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-mint-400" />
                <span className="text-teal-100">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Guarantee sits directly above the CTA, as the strongest reason to click. */}
      <div className="mt-10 rounded-xl border border-teal-700 bg-teal-950/50 p-6 md:p-7">
        <h3 className="text-[1.05rem] text-white">{repair.guarantee.title}</h3>
        <p className="mt-2.5 text-[0.97rem] text-teal-100">{repair.guarantee.body}</p>
        <p className="mt-3 text-[0.85rem] text-teal-300">{repair.guarantee.terms}</p>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <ButtonLink href={cta.href} variant="mint" size="lg" className="w-full sm:w-auto">
          {cta.label}
        </ButtonLink>
        <p className="text-[0.85rem] text-teal-300">
          {cta.isCheckout
            ? "Secure checkout. We start once admin access is verified."
            : "We confirm scope and access on the call, then start the clock."}
        </p>
      </div>
    </article>
  );
}

/* --------------------------------------------------------------- rebuild */

export function RebuildCard({ tier }: { tier: RebuildTier }) {
  const featured = Boolean(tier.featured);
  const cta = ctaFor(`rebuild-${tier.slug}`, `Start ${tier.name}`);

  return (
    <article
      className={`relative flex w-full flex-col rounded-xl border p-7 transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-8 ${
        featured
          ? "border-teal-700 bg-teal-900 text-teal-100 shadow-[var(--shadow-lift)] lg:-mt-4 lg:mb-[-1rem]"
          : "border-line bg-white hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
      }`}
    >
      {featured && site.holiday ? (
        <span
          className="pointer-events-none absolute inset-x-0 -top-px h-4 overflow-hidden rounded-t-xl"
          aria-hidden="true"
        >
          <SnowCap className="h-full w-full" />
        </span>
      ) : null}

      {featured ? (
        <span className="absolute -top-3 left-7 rounded-full bg-mint-400 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-teal-900 md:left-8">
          Most popular
        </span>
      ) : null}

      <h3 className={`text-xl ${featured ? "text-white" : ""}`}>{tier.name}</h3>
      <p className={`mt-1.5 text-[0.9rem] ${featured ? "text-teal-200" : "text-subtle"}`}>
        {tier.bestFor}
      </p>

      <p className="mt-6 flex items-baseline gap-2">
        <span
          className={`text-[2.4rem] font-extrabold tracking-tight ${
            featured ? "text-white" : "text-ink"
          }`}
        >
          {usd(tier.price)}
        </span>
        <span className={`text-[0.85rem] ${featured ? "text-teal-300" : "text-subtle"}`}>
          one-time
        </span>
      </p>

      <p className={`mt-4 text-[0.95rem] ${featured ? "text-teal-100" : ""}`}>
        {tier.summary}
      </p>

      <ul className="mt-7 mb-9 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-[0.95rem]">
            <CheckIcon
              className={`mt-1 h-4 w-4 shrink-0 ${featured ? "text-mint-400" : "text-teal-600"}`}
            />
            <span className={featured ? "text-teal-100" : ""}>{feature}</span>
          </li>
        ))}
      </ul>

      <ButtonLink
        href={cta.href}
        variant={featured ? "mint" : "secondary"}
        size="lg"
        className="mt-auto w-full"
      >
        {cta.label}
      </ButtonLink>
    </article>
  );
}

export function RebuildGrid() {
  return (
    <>
      <ul className="grid gap-6 lg:grid-cols-3 lg:gap-5">
        {rebuildTiers.map((tier) => (
          <li key={tier.slug} className="flex">
            <RebuildCard tier={tier} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-[0.95rem] font-semibold text-ink">
        {rebuildTerms.ownership}
      </p>
      <p className="mt-1.5 text-center text-[0.9rem] text-subtle">
        {rebuildTerms.payment}
      </p>
    </>
  );
}

/* ------------------------------------------------------------ care plans */

export function CarePlanCard({ plan }: { plan: CarePlan }) {
  const cta = plan.comingSoon
    ? { label: "Join the waitlist", href: "/contact", isCheckout: false }
    : ctaFor(`care-${plan.slug}`, `Start ${plan.name}`);

  return (
    <article
      className={`flex h-full flex-col rounded-lg border bg-white p-6 transition-[border-color,box-shadow] duration-300 ${
        plan.featured ? "border-teal-300 shadow-[var(--shadow-soft)]" : "border-line hover:border-teal-200"
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg">{plan.name}</h3>
        <p className="text-right">
          <span className="text-2xl font-extrabold text-ink">{usd(plan.price)}</span>
          <span className="text-[0.8rem] text-subtle">/mo</span>
        </p>
      </div>

      {plan.comingSoon ? (
        <span className="mt-3 inline-flex w-fit rounded-full bg-surface px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-subtle">
          Coming soon
        </span>
      ) : null}

      <p className="mt-3 text-[0.92rem]">{plan.summary}</p>

      <ul className="mt-5 mb-7 space-y-2.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-[0.92rem]">
            <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-teal-600" />
            {feature}
          </li>
        ))}
      </ul>

      <ButtonLink href={cta.href} variant="secondary" size="md" className="mt-auto w-full">
        {cta.label}
      </ButtonLink>
    </article>
  );
}

export function CarePlanGrid() {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {carePlans.map((plan) => (
        <li key={plan.slug} className="flex">
          <CarePlanCard plan={plan} />
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- add-on */

export function AddOnCard({ addOn }: { addOn: AddOn }) {
  const cta = ctaFor(`addon-${addOn.slug}`, `Add ${addOn.name}`);

  return (
    <article className="grid gap-7 rounded-xl border border-line bg-white p-7 md:grid-cols-[1.1fr_0.9fr] md:p-9">
      <div>
        <h3 className="text-xl">{addOn.name}</h3>
        <p className="mt-3 text-[0.98rem]">{addOn.summary}</p>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="text-[2rem] font-extrabold tracking-tight text-ink">
            {usd(addOn.price)}
          </span>
          <span className="text-[0.85rem] text-subtle">{addOn.cadence}</span>
        </p>
        <p className="mt-2 text-[0.88rem] text-subtle">{addOn.note}</p>
      </div>

      <div className="flex flex-col">
        <ul className="space-y-2.5">
          {addOn.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-[0.93rem]">
              <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-teal-600" />
              {feature}
            </li>
          ))}
        </ul>
        <ButtonLink href={cta.href} size="lg" className="mt-7 w-full md:mt-auto">
          {cta.label}
        </ButtonLink>
      </div>
    </article>
  );
}

export function AddOnList() {
  return (
    <ul className="grid gap-6">
      {addOns.map((addOn) => (
        <li key={addOn.slug}>
          <AddOnCard addOn={addOn} />
        </li>
      ))}
    </ul>
  );
}
