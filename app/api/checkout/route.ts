import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { PRODUCTS, isProductId } from "@/lib/products";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const productId = (body as { productId?: unknown })?.productId;
  if (!isProductId(productId)) {
    return NextResponse.json(
      { error: "Unknown or missing productId." },
      { status: 400 }
    );
  }

  const product = PRODUCTS[productId];

  // Build the price inline so the demo needs no pre-created Stripe Prices.
  const priceData: Stripe.Checkout.SessionCreateParams.LineItem.PriceData = {
    currency: product.currency,
    product_data: {
      name: product.name,
      description: product.description,
    },
    unit_amount: product.unitAmount,
    ...(product.mode === "subscription" && product.interval
      ? { recurring: { interval: product.interval } }
      : {}),
  };

  const origin =
    req.headers.get("origin") ??
    process.env.NEXT_PUBLIC_BASE_URL ??
    "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: product.mode,
      line_items: [{ price_data: priceData, quantity: 1 }],
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a Checkout URL." },
        { status: 502 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create Checkout Session.";
    console.error("[checkout] error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
