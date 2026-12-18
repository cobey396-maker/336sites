"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <h1 className="text-2xl">Something went wrong</h1>
      <p className="mt-2 text-sm text-subtle">
        If this is a fresh setup, check that <code>DATABASE_URL</code> is set and that you ran{" "}
        <code>npm run db:setup</code>.
      </p>
      {error.digest && <p className="mt-2 text-xs text-subtle">Error id: {error.digest}</p>}
      <button onClick={reset} className="btn-primary mt-6">Try again</button>
    </main>
  );
}
