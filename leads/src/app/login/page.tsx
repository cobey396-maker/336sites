import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-5">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">336 Sites</p>
      <h1 className="mt-1 text-2xl">Lead finder</h1>
      <p className="mt-2 mb-6 text-sm text-subtle">Private tool. Sign in to find and text leads.</p>
      <LoginForm next={next ?? "/"} />
    </main>
  );
}
