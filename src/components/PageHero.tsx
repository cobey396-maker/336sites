import type { ReactNode } from "react";
import { Eyebrow } from "@/components/Section";

/** Interior-page opener. A full-bleed colour band, matching the home hero. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="band wash-top relative overflow-hidden py-20 md:py-28">
      <div
        className="grid-lines-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_right,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="max-w-3xl reveal">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-[clamp(2.3rem,1.5rem+3.4vw,3.9rem)] text-white">
            {title}
          </h1>
          {lead ? (
            <p className="mt-6 max-w-2xl text-[1.08rem] text-mint-100">{lead}</p>
          ) : null}
          {children ? <div className="mt-10">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
