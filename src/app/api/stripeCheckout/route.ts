import { NextResponse } from "next/server";
import { stripe } from "../../../lib/stripe";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, orderId } = body;

    // Convert your cart items into Stripe Format
    const line_items = items.map((item: any) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          // images: [item.image] // If you have images
        },
        unit_amount: Math.round(item.price * 100), // Stripe expects cents
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: line_items,
      mode: "payment",
      success_url: `${req.headers.get(
        "origin"
      )}/stripe?session_id={CHECKOUT_SESSION_ID}&status=success&orderId=${orderId}`,
      cancel_url: `${req.headers.get("origin")}?status=payment failed`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
