import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl text-amber-600">
        ↩
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-neutral-900">
        Checkout canceled
      </h1>
      <p className="mt-3 text-base text-neutral-600">
        No charge was made. You can head back and try again whenever you like.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
      >
        Back home
      </Link>
    </main>
  );
}
