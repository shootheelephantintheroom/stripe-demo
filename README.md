# Stripe Checkout Demo

A standalone [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind
demo of [Stripe Checkout](https://stripe.com/docs/payments/checkout) in **test
mode**. It offers two products:

- **Lifetime License — $49** — a one-time payment (`mode: 'payment'`)
- **Pro — $9/mo** — a monthly subscription (`mode: 'subscription'`)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add your Stripe **test mode** keys. Copy `.env.example` to `.env.local` and
   fill in:

   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

   - `STRIPE_SECRET_KEY` — from <https://dashboard.stripe.com/test/apikeys>
   - `STRIPE_WEBHOOK_SECRET` — see the webhook section below

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open <http://localhost:3000>.

## Completing a test payment

On the Stripe Checkout page, use the test card:

- **Card:** `4242 4242 4242 4242`
- **Expiry:** any future date (e.g. `12/34`)
- **CVC:** any 3 digits
- **ZIP:** any 5 digits

Successful payments land on `/success`; canceling returns you to `/cancel`.

## Webhook (checkout.session.completed)

The webhook at `app/api/webhook/route.ts` performs **real** Stripe signature
verification with `stripe.webhooks.constructEvent` and logs
`checkout.session.completed` events to the server console.

To test it locally with the [Stripe CLI](https://stripe.com/docs/stripe-cli):

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

Copy the `whsec_...` signing secret it prints into `STRIPE_WEBHOOK_SECRET` in
`.env.local`, then complete a checkout. You'll see the event logged by the dev
server.

## Project structure

| Path                        | Purpose                                              |
| --------------------------- | ---------------------------------------------------- |
| `app/page.tsx`              | Product cards + Checkout buttons + test card info    |
| `app/api/checkout/route.ts` | Creates the Checkout Session, returns the URL        |
| `app/api/webhook/route.ts`  | Verifies the Stripe signature, logs the event        |
| `app/success/page.tsx`      | Post-payment confirmation                            |
| `app/cancel/page.tsx`       | Canceled-checkout page                               |
| `lib/stripe.ts`             | Server-side Stripe client                            |
| `lib/products.ts`           | Shared product catalog (UI + pricing)                |

All keys are test mode; no real charges occur.
