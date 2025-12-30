import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "../../../lib/stripe";

export async function POST() {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Lime Green T-Shirt", // Get this from your database
              images: ["https://example.com/shirt.png"],
            },
            unit_amount: 2000, // $20.00 (amount is in cents)
          },
          quantity: 1,
        },
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Lime red T-Shirt", // Get this from your database
              images: ["https://example.com/shirt.png"],
            },
            unit_amount: 50, // $20.00 (amount is in cents)
          },
          quantity: 10,
        },
      ],
      mode: "payment",
      //success_url: `http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}`,
      success_url: origin,
      cancel_url: "http://localhost:3000/cancel",
      currency: "usd",
    });
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 }
    );
  }
}
