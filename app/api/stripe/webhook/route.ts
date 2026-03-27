import { NextResponse } from 'next/server';

export async function POST() {
  // Validate Stripe webhook signature with STRIPE_WEBHOOK_SECRET.
  return NextResponse.json({ ok: true, message: 'Webhook endpoint placeholder' });
}
