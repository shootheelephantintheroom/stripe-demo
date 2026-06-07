// Shared product catalog used by both the page (display) and the checkout API
// (pricing). Keeping it in one place means the UI and the Stripe session can
// never drift apart.

export type ProductId = "lifetime" | "pro";

export type Product = {
  id: ProductId;
  name: string;
  description: string;
  /** Amount in the smallest currency unit (cents). */
  unitAmount: number;
  currency: string;
  /** Stripe Checkout mode this product maps to. */
  mode: "payment" | "subscription";
  /** Billing interval — only meaningful for subscriptions. */
  interval?: "month";
  /** Human-friendly price label for the UI. */
  priceLabel: string;
};

export const PRODUCTS: Record<ProductId, Product> = {
  lifetime: {
    id: "lifetime",
    name: "Lifetime License",
    description: "Pay once, use forever. A single one-time purchase.",
    unitAmount: 4900,
    currency: "usd",
    mode: "payment",
    priceLabel: "$49",
  },
  pro: {
    id: "pro",
    name: "Pro",
    description: "Full access, billed monthly. Cancel anytime.",
    unitAmount: 900,
    currency: "usd",
    mode: "subscription",
    interval: "month",
    priceLabel: "$9/mo",
  },
};

export function isProductId(value: unknown): value is ProductId {
  return value === "lifetime" || value === "pro";
}
