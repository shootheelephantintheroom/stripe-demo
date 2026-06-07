import Link from "next/link";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-3xl">
        ✓
      </div>
      <h1 className="mt-6 text-2xl font-bold">Payment successful</h1>
      <p className="mt-3 text-neutral-400">
        Thanks for your purchase! Your Stripe Checkout session completed
        successfully.
      </p>
      {sessionId && (
        <p className="mt-4 break-all rounded-lg bg-white/5 px-3 py-2 font-mono text-xs text-neutral-500">
          session_id: {sessionId}
        </p>
      )}
      <Link
        href="/"
        className="mt-8 rounded-lg bg-indigo-500 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-400"
      >
        Back home
      </Link>
    </main>
  );
}
