"use client";

import React, { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaCircleCheck } from "react-icons/fa6";
import { useCart } from "@/lib/CartContext";

const OrderSuccessPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const hasSentEmail = useRef(false); // Ref prevents double-sending in Strict Mode
  // In a real app, get these from your Auth provider or state
  const userEmail = "kasunnilendrapro@gmail.com";
  const userName = "Customer Name";

  // Extracting data from URL parameters
  const orderId = searchParams.get("orderId") || "1A2B3CAD5E"; // Fallback for demo
  const status = searchParams.get("status");

  useEffect(() => {
    if (status === "success") {
      // Clear the cart only once when the success page is verified
      //clearCart();if (status === 'success' && orderId && !hasSentEmail.current) {

      sendOrderConfirmation(orderId, userEmail, userName);

      hasSentEmail.current = true; // Mark as sent
    }
  }, [status, orderId]); //clearCart]);

  const sendOrderConfirmation = async (
    orderId: string,
    email: string,
    name: string
  ) => {
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          orderId: orderId,
          customerName: name,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send email");
      }

      console.log("Email sent successfully!");
    } catch (error) {
      console.error("Error sending email:", error);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Success Icon */}
        <div className="flex justify-center">
          <FaCircleCheck className="h-16 w-16 text-lime-500" />
        </div>

        {/* Success Message */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-800">
            Thank You For Your Order!
          </h1>
          <p className="text-gray-600">Your order has placed successfully</p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white border-2 border-lime-200 rounded-lg p-8 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 uppercase tracking-tight">
            ORDER #{orderId}
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={() => router.push("/")}
            className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition-colors cursor-pointer"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => router.push("/orders")}
            className="flex-1 px-6 py-3 bg-lime-500 hover:bg-lime-600 text-white font-bold rounded-lg shadow-lg shadow-lime-100 transition-all cursor-pointer"
          >
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
