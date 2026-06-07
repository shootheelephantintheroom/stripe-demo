import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/15 text-3xl">
        ↩
      </div>
      <h1 className="mt-6 text-2xl font-bold">Checkout canceled</h1>
      <p className="mt-3 text-neutral-400">
        No charge was made. You can head back and try again whenever you like.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-indigo-500 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-400"
      >
        Back home
      </Link>
    </main>
  );
}
