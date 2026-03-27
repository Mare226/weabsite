import { NextResponse } from 'next/server';
import { createStripeCheckoutSession } from '@/lib/stripe/checkout';

export async function POST(request: Request) {
  const body = await request.json();
  const session = await createStripeCheckoutSession({ cartId: body.cartId, email: body.email });
  return NextResponse.json(session);
}
