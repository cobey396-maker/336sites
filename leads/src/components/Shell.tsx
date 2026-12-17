import Link from "next/link";
import { logoutAction } from "@/app/actions";

/** Header and page frame for every signed-in page. */
export function Shell({ children, active }: { children: React.ReactNode; active: "search" | "leads" }) {
  const tab = (href: string, label: string, on: boolean) => (
    <Link
      href={href}
      aria-current={on ? "page" : undefined}
      className={`btn-ghost px-3 ${on ? "bg-teal-50 text-teal-800" : ""}`}
    >
      {label}
    </Link>
  );
  return (
    <>
      <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center gap-1 px-4 py-2">
          <Link href="/" className="mr-auto whitespace-nowrap font-bold text-ink">
            336 Sites <span className="hidden font-medium text-subtle sm:inline">leads</span>
          </Link>
          {tab("/", "Search", active === "search")}
          {tab("/leads", "Leads", active === "leads")}
          <form action={logoutAction}>
            <button className="btn-ghost whitespace-nowrap px-3 text-subtle">Sign out</button>
          </form>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 pt-6 pb-16">{children}</main>
    </>
  );
}
