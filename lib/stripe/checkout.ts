export interface CheckoutSessionInput {
  cartId: string;
  email?: string;
}

export async function createStripeCheckoutSession(input: CheckoutSessionInput) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return {
      status: 'placeholder',
      message: `Stripe ni konfiguriran. Checkout mock za košarico ${input.cartId}.`
    };
  }

  // Server route will create Stripe checkout session and return redirect URL.
  return {
    status: 'ready',
    message: 'Implementiraj povezavo do Stripe SDK na server strani.'
  };
}
