import Link from "next/link";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">
        ✓
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-neutral-900">
        Payment successful
      </h1>
      <p className="mt-3 text-base text-neutral-600">
        Thanks for your purchase. Your Stripe Checkout session completed
        successfully.
      </p>
      {sessionId && (
        <p className="mt-5 break-all rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2 font-mono text-xs text-neutral-500">
          session_id: {sessionId}
        </p>
      )}
      <Link
        href="/"
        className="mt-8 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
      >
        Back home
      </Link>
    </main>
  );
}
