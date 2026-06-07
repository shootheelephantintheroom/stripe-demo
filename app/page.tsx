"use client";

import { useState } from "react";
import { PRODUCTS, type ProductId } from "@/lib/products";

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
      <button
        onClick={handleClick}
        disabled={loading}
        className="w-full rounded-lg bg-indigo-500 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Redirecting…" : `Buy ${product.name} — ${product.priceLabel}`}
      </button>
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}

function ProductCard({ productId }: { productId: ProductId }) {
  const product = PRODUCTS[productId];
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-lg">
      <div>
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">{product.name}</h2>
          <span className="text-2xl font-bold text-indigo-300">
            {product.priceLabel}
          </span>
        </div>
        <p className="mt-2 text-sm text-neutral-400">{product.description}</p>
        <span className="mt-4 inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-xs uppercase tracking-wide text-neutral-400">
          {product.mode === "subscription" ? "Recurring" : "One-time"}
        </span>
      </div>
      <div className="mt-6">
        <CheckoutButton productId={productId} />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Stripe Checkout Demo
        </h1>
        <p className="mt-3 text-neutral-400">
          A one-time purchase and a monthly subscription, powered by Stripe
          Checkout in test mode.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2">
        <ProductCard productId="lifetime" />
        <ProductCard productId="pro" />
      </section>

      <section className="mt-10 rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-5 text-sm">
        <h3 className="font-semibold text-neutral-200">Test card</h3>
        <p className="mt-1 text-neutral-400">
          Use this card on the Stripe Checkout page to complete a payment — no
          real money moves.
        </p>
        <ul className="mt-3 space-y-1 font-mono text-neutral-300">
          <li>
            Card: <span className="text-white">4242 4242 4242 4242</span>
          </li>
          <li>
            Expiry: <span className="text-white">any future date</span> (e.g.
            12/34)
          </li>
          <li>
            CVC: <span className="text-white">any 3 digits</span>
          </li>
          <li>
            ZIP: <span className="text-white">any 5 digits</span>
          </li>
        </ul>
      </section>
    </main>
  );
}
