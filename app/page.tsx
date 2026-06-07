"use client";

import { useState } from "react";
import { PRODUCTS, type ProductId } from "@/lib/products";

const BUTTON_CLASS =
  "w-full rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:cursor-not-allowed disabled:opacity-60";

function CheckoutButton({ productId }: { productId: ProductId }) {
  const product = PRODUCTS[productId];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });

      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Could not start checkout.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={handleClick} disabled={loading} className={BUTTON_CLASS}>
        {loading ? "Redirecting…" : `Get ${product.name}`}
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function ProductCard({ productId }: { productId: ProductId }) {
  const product = PRODUCTS[productId];
  return (
    <div className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
      <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
        {product.mode === "subscription" ? "Subscription" : "One-time"}
      </span>

      <h2 className="mt-3 text-lg font-semibold text-neutral-900">
        {product.name}
      </h2>

      <div className="mt-1 flex items-baseline gap-1">
        <span className="text-4xl font-bold tracking-tight text-neutral-900">
          {product.priceLabel}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        {product.description}
      </p>

      <div className="mt-auto pt-8">
        <CheckoutButton productId={productId} />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-20">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Stripe Checkout Demo
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base text-neutral-600">
          A live Stripe Checkout integration running in test mode — no real money
          ever moves.
        </p>
      </header>

      <section className="mt-12 grid gap-6 sm:grid-cols-2">
        <ProductCard productId="lifetime" />
        <ProductCard productId="pro" />
      </section>

      <section className="mx-auto mt-10 w-full max-w-xl rounded-xl border border-neutral-200 bg-neutral-100 p-5">
        <h3 className="text-sm font-semibold text-neutral-900">
          Testing the checkout
        </h3>
        <p className="mt-1 text-sm text-neutral-600">
          On the Stripe page, pay with the test card below.
        </p>
        <dl className="mt-3 space-y-1.5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-neutral-500">Card number</dt>
            <dd className="font-mono text-neutral-900">4242 4242 4242 4242</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-neutral-500">Expiry</dt>
            <dd className="font-mono text-neutral-900">any future date</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-neutral-500">CVC</dt>
            <dd className="font-mono text-neutral-900">any 3 digits</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
