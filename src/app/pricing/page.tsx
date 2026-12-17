import type { Metadata } from "next";
import { CTABand } from "@/components/CTABand";
import { FAQ } from "@/components/FAQ";
import { PageHero } from "@/components/PageHero";
import {
  AddOnList,
  CarePlanGrid,
  RebuildGrid,
  RepairCard,
} from "@/components/PricingCard";
import { Section, SectionHeading } from "@/components/Section";
import { CheckIcon } from "@/components/Icons";
import {
  addOns,
  rebuildTiers,
  repair,
  repairPriceNow,
  pilotOpen,
  usd,
} from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Your site isn't ugly. It's leaking quotes. The ${repair.name} is ${usd(
    repairPriceNow,
  )}, fixed in 48 hours or you don't pay. Rebuilds from ${usd(
    rebuildTiers[0].price,
  )}, care plans from ${usd(99)}/month.`,
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Your site isn't ugly. It's leaking quotes. Fixed in 48 hours or you don't pay."
        lead="Start with the repair. If the site underneath it is past saving, rebuild it — same quote form, same call bar, more pages."
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[0.92rem] font-medium">
          {[
            repair.payment,
            "You own the code and the domain",
            "No long-term contracts",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-teal-600" />
              {item}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* 1 — Repair, the headline offer */}
      <Section>
        <RepairCard />
      </Section>

      {/* 2 — Rebuilds */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Rebuilds"
          title="When the site underneath is the problem"
          lead="Every rebuild ships with the same quote form, spam filter and call bar as the repair. Pick the page count that matches the work you sell."
          align="center"
        />
        <div className="mt-14">
          <RebuildGrid />
        </div>
      </Section>

      {/* 3 — Care plans */}
      <Section tone="mint">
        <div className="grid gap-12 lg:grid-cols-[0.58fr_1.42fr] lg:items-start lg:gap-12">
          <SectionHeading
            eyebrow="Care plans"
            title="Keep the thing that takes your calls working"
            lead="Monthly, cancel any time. A form that broke in March and got noticed in June is the most expensive thing on your site."
          />
          <CarePlanGrid />
        </div>
      </Section>

      {/* 4 — Add-on */}
      <Section>
        <SectionHeading
          eyebrow="Add-on"
          title="Catch the calls you miss"
          lead="Bolt this onto a repair or a rebuild. Included with the Pro tier."
          align="center"
        />
        <div className="mx-auto mt-14 max-w-4xl">
          <AddOnList />
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:gap-16">
          <SectionHeading eyebrow="Questions" title="The things everyone asks" />
          <FAQ />
        </div>
      </Section>

      <CTABand
        title={
          pilotOpen
            ? `${repair.pilotSpotsRemaining} pilot spots left at ${usd(repair.pilotPrice)}`
            : "Not sure which one you need?"
        }
        lead={`Send me your site. I will tell you whether it needs the ${usd(
          repairPriceNow,
        )} repair or a rebuild — and if the form is already fine, I will say so. ${
          addOns[0].name
        } can be added to either.`}
      />
    </>
  );
}
