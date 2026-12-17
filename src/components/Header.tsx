"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/Button";
import { ArrowRightIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/Icons";
import { nav, site } from "@/lib/site";
import { StringLights } from "@/components/holiday/Decorations";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // The menu remembers which route it was opened on, so navigating away closes
  // it during render. Cheaper and less glitchy than resetting it in an effect.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  /* Every page opens on a colour band, so at scroll-top the header paints the
     band colour and meets it seamlessly. The mobile panel is cream, so opening
     it switches the bar to its scrolled appearance. */
  const onBand = !scrolled && !open;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        onBand
          ? "border-transparent bg-[var(--color-band)]"
          : "border-line bg-background/85 backdrop-blur-md"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <div className="container-x flex h-19 items-center justify-between gap-3 md:gap-6">
        <Logo tone={onBand ? "light" : "dark"} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center rounded-full px-4 text-[0.94rem] font-semibold transition-colors duration-200 ${
                    isActive(item.href)
                      ? onBand
                        ? "text-white"
                        : "text-teal-700"
                      : onBand
                        ? "text-white/90 hover:text-white"
                        : "text-body hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) ? (
                    <span
                      className={`absolute inset-x-4 bottom-1.5 h-0.5 rounded-full ${
                        onBand ? "bg-mint-300" : "bg-mint-500"
                      }`}
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[0.94rem] font-semibold transition-colors duration-200 ${
              onBand ? "text-white hover:text-mint-200" : "text-ink hover:text-teal-700"
            }`}
          >
            <PhoneIcon
              className={`h-4 w-4 ${onBand ? "text-mint-300" : "text-teal-600"}`}
            />
            {site.phone}
          </a>
          <ButtonLink href="/contact" variant={onBand ? "white" : "primary"}>
            Get a quote
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>

        {/* Tap-to-call, always visible on mobile — the fastest path for a
            visitor standing on a job site. */}
        <a
          href={site.phoneHref}
          aria-label={`Call ${site.phone}`}
          className={`inline-grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-colors duration-200 lg:hidden ${
            onBand
              ? "bg-white text-teal-700 hover:bg-mint-100"
              : "bg-teal-700 text-white hover:bg-teal-600"
          }`}
        >
          <PhoneIcon className="h-[1.1rem] w-[1.1rem]" />
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`-ml-1 inline-grid h-11 w-11 cursor-pointer place-items-center rounded-full border transition-colors duration-200 lg:hidden ${
            onBand
              ? "border-white/45 text-white hover:bg-white/10"
              : "border-line text-ink hover:bg-surface"
          }`}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {site.holiday ? (
        <StringLights className="pointer-events-none absolute inset-x-0 top-full h-9 w-full md:h-11" />
      ) : null}

      {/* Mobile navigation */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-line bg-background lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x py-4">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex min-h-13 items-center border-b border-line text-[1.02rem] font-semibold ${
                    isActive(item.href) ? "text-teal-700" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 pb-2">
            <ButtonLink href="/contact" size="lg">
              Get a free quote
            </ButtonLink>
            <ButtonLink href={site.phoneHref} variant="secondary" size="lg">
              <PhoneIcon className="h-4 w-4 text-teal-600" />
              Call {site.phone}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
