import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { CTABand } from "@/components/CTABand";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section, SectionHeading } from "@/components/Section";
import { ArrowRightIcon } from "@/components/Icons";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Recent websites built by 336 Sites for home services, retail, professional services and creative businesses in Greensboro, NC.",
};

const industries = ["Lawn & landscaping", "Barbershop", "Exterior cleaning"];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Recent work for local businesses"
        lead="A few recent builds for small businesses around the Triad."
      >
        <ul className="flex flex-wrap gap-2">
          {industries.map((industry) => (
            <li
              key={industry}
              className="rounded-full border border-line bg-white px-4 py-2 text-[0.85rem] font-semibold text-body"
            >
              {industry}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section>
        <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            eyebrow="What they have in common"
            title="Different industries, the same three jobs"
            lead="Look good enough to trust, load fast enough to keep, and make the next step obvious."
          />
          {/* Numbered rows, not a three-up card grid: each line is read, not
              scanned as a tile. */}
          <ol className="divide-y divide-line border-y border-line">
            {[
              {
                n: "01",
                t: "Earn trust fast",
                d: "Clear design, real photos and proof that you do the work.",
              },
              {
                n: "02",
                t: "Load in under a second",
                d: "On a phone, on mobile data, in a parking lot.",
              },
              {
                n: "03",
                t: "Make contact easy",
                d: "Tap to call, short forms, no hunting for a phone number.",
              },
            ].map((item) => (
              <li key={item.n} className="grid gap-x-5 gap-y-1 py-6 sm:grid-cols-[2.5rem_11rem_1fr]">
                <span className="text-[0.8rem] font-extrabold tracking-[0.16em] text-mint-700">
                  {item.n}
                </span>
                <h3 className="text-[1.05rem]">{item.t}</h3>
                <p className="text-[0.95rem]">{item.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="mint">
        <div className="rounded-2xl border border-dashed border-teal-200 bg-white/70 px-7 py-12 text-center md:px-16">
          <h2 className="text-[clamp(1.4rem,1.1rem+1.4vw,2rem)]">
            Want to see something closer to your industry?
          </h2>
          <p className="mx-auto mt-4 max-w-xl">
            I have work that is not published here yet. Tell me your trade and I will
            send over the two or three most relevant examples.
          </p>
          <ButtonLink href="/contact" size="lg" className="mt-8">
            Ask for relevant examples
            <ArrowRightIcon className="h-[1.1rem] w-[1.1rem]" />
          </ButtonLink>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
