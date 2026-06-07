import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;

if (!secretKey) {
  throw new Error(
    "STRIPE_SECRET_KEY is not set. Add it to .env.local (test mode key)."
  );
}

// Pin to the SDK's bundled API version by omitting `apiVersion`.
export const stripe = new Stripe(secretKey);
