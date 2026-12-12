const STRIPE_API = 'https://api.stripe.com/v1';
const SIGNATURE_TOLERANCE_SECONDS = 300;

export interface PaidSession {
  id: string;
  buyerEmail: string | null;
}

export interface StripeEvent {
  type: string;
  data: { object: { id: string } };
}

/** A coupon put on every checkout until `endsAt`, an ISO time. */
export interface CheckoutDiscount {
  coupon: string;
  endsAt: string;
}

/**
 * Stripe takes one discount per checkout and refuses a coupon next to the code field, so while
 * our discount runs nobody can type a code.
 */
export function discountParameters(
  discount: CheckoutDiscount | undefined,
  now: Date,
): Record<string, string> {
  if (discount && now < new Date(discount.endsAt)) {
    return { 'discounts[0][coupon]': discount.coupon };
  }
  return { allow_promotion_codes: 'true' };
}

export async function startCheckout(
  priceId: string,
  discount: CheckoutDiscount | undefined,
  secretKey: string,
  origin: string,
) {
  const response = await fetch(`${STRIPE_API}/checkout/sessions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      'line_items[0][price]': priceId,
      'line_items[0][quantity]': '1',
      mode: 'payment',
      ...discountParameters(discount, new Date()),
      'managed_payments[enabled]': 'true',
      success_url: `${origin}/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/`,
    }),
  });
  if (!response.ok) return null;

  const session = (await response.json()) as { url: string };
  return session.url;
}

export async function fetchPaidSession(
  sessionId: string,
  secretKey: string,
): Promise<PaidSession | null> {
  const response = await fetch(
    `${STRIPE_API}/checkout/sessions/${encodeURIComponent(sessionId)}`,
    { headers: { Authorization: `Bearer ${secretKey}` } },
  );
  if (!response.ok) return null;

  const session = (await response.json()) as {
    id: string;
    payment_status: string;
    customer_details?: { email?: string | null };
  };
  if (session.payment_status === 'unpaid') return null;

  // Stripe also sends the buyer's name and home address. We do not read them.
  return { id: session.id, buyerEmail: session.customer_details?.email ?? null };
}

export async function verifiedWebhookEvent(
  request: Request,
  signingSecret: string,
): Promise<StripeEvent | null> {
  const header = request.headers.get('stripe-signature') ?? '';
  const body = await request.text();

  const timestamp = /t=(\d+)/.exec(header)?.[1];
  const signatures = [...header.matchAll(/v1=([a-f0-9]{64})/g)].map((match) => match[1]);
  if (!timestamp || signatures.length === 0) return null;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > SIGNATURE_TOLERANCE_SECONDS) return null;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(signingSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify'],
  );
  const signedPayload = new TextEncoder().encode(`${timestamp}.${body}`);

  // Stripe sends more than one signature while a signing secret is being replaced.
  for (const signature of signatures) {
    const bytes = Uint8Array.from(signature.match(/../g)!, (pair) => parseInt(pair, 16));
    if (await crypto.subtle.verify('HMAC', key, bytes, signedPayload)) {
      return JSON.parse(body) as StripeEvent;
    }
  }
  return null;
}
