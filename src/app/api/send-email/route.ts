import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

// Initialize with your API Key
sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

export async function POST(req: Request) {
  try {
    const { email, orderId, customerName } = await req.json();

    const msg = {
      to: email, // Recipient
      from: process.env.SENDGRID_FROM_EMAIL as string, // Verified Sender
      subject: `Order Confirmation: #${orderId}`,
      text: `Thank you for your order, ${customerName}! Your order ID is ${orderId}.`, // Plain text version
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h1 style="color: #84cc16;">Thank You For Your Order!</h1>
          <p>Hi ${customerName},</p>
          <p>We've received your order <strong>#${orderId}</strong> and are getting it ready for shipment.</p>
          <hr style="border: 1px solid #eee;" />
          <p style="font-size: 12px; color: #666;">If you have any questions, just reply to this email.</p>
        </div>
      `,
    };

    await sgMail.send(msg);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("SendGrid Error:", error.response?.body || error.message);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
