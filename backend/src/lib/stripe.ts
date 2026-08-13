/**
 * Stripe Checkout adapter.
 * Without STRIPE_SECRET_KEY, checkout is simulated for local development.
 */

export function paymentsConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

interface CheckoutArgs {
  courseId: string;
  courseTitle: string;
  amount: number; // cents
  currency?: string;
  userEmail: string;
  successUrl: string;
  cancelUrl: string;
}

export interface CheckoutResult {
  url: string;
  sessionId: string;
  simulated: boolean;
}

export async function createCheckoutSession(
  args: CheckoutArgs
): Promise<CheckoutResult> {
  if (!paymentsConfigured()) {
    // Simulated checkout: send the user straight to the success URL.
    return {
      url: args.successUrl,
      sessionId: `sim_${Date.now()}`,
      simulated: true,
    };
  }

  // --- Enable after `npm i stripe` -----------------------------------------
  // const Stripe = (await import("stripe")).default;
  // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  // const session = await stripe.checkout.sessions.create({
  //   mode: "payment",
  //   customer_email: args.userEmail,
  //   line_items: [
  //     {
  //       quantity: 1,
  //       price_data: {
  //         currency: args.currency || "usd",
  //         product_data: { name: args.courseTitle },
  //         unit_amount: args.amount,
  //       },
  //     },
  //   ],
  //   metadata: { courseId: args.courseId },
  //   success_url: args.successUrl,
  //   cancel_url: args.cancelUrl,
  // });
  // return { url: session.url!, sessionId: session.id, simulated: false };

  throw new Error("Stripe is configured but the SDK block is not enabled.");
}
