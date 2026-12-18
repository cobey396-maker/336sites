import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <h1 className="text-2xl">Not found</h1>
      <p className="mt-2 text-sm text-subtle">That lead or search doesn’t exist.</p>
      <Link href="/" className="btn-primary mt-6">Back to search</Link>
    </main>
  );
}
