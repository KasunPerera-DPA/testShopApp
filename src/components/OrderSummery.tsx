"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/lib/CartContext";
import { useUser } from "@auth0/nextjs-auth0/client";
import { addOrder } from "@/lib/orderService";
import {
  OrderSummeryProps,
  OrderData,
  OrderItemData,
  OrdersDtoAtomic,
  OrdersDto,
} from "@/lib/types";
import toast from "react-hot-toast";
import { getAccessToken } from "@auth0/nextjs-auth0";

const OrderSummery: React.FC<OrderSummeryProps> = ({
  viewMode,
  orderToView,
  orderItemsToView,
}) => {
  const { cartTotal, cartItems, showHideOrder, clearCart } = useCart();

  const displayTotal =
    viewMode == "submit" ? cartTotal : orderToView?.billTotal || 0;

  const [isClient, setIsClient] = useState(false);
  const [accessToken, setAccessToken] = useState<string | undefined>();

  useEffect(() => {
    setIsClient(true);
    async function getToken() {
      try {
        const accessToken = await getAccessToken();
        setAccessToken(accessToken);
      } catch (err) {}
    }

    getToken();
  }, []);

  const user = useUser();

  const submitOrder = async () => {
    // Logic to update cart context
    const orderId = Date.now().toString();
    const deliveryAddressElement = document.getElementById(
      "dAddress"
    ) as HTMLTextAreaElement;
    const deliveryAddress = deliveryAddressElement.value;

    if (!deliveryAddress || deliveryAddress == "") {
      toast("Please enter a delivery address!", {
        icon: "📍",
        style: {
          background: "#fefce8", // Light yellow background
          border: "1px solid #facc15", // Yellow border
          color: "#854d0e", // Dark yellow text
        },
      });
      return;
    }

    const orderItemsData: OrderItemData[] = cartItems.map((item) => ({
      orderId: orderId,
      prodId: item.id,
      prodName: item.name,
      quantity: item.quantity,
      unitprice: item.price,
      isActive: true,
    }));

    const newOrderData: OrdersDtoAtomic = {
      orderId: orderId,
      userId: user ? user.user?.email : "no user",
      orderDate: new Date().toISOString(),
      deliveryaddress: deliveryAddress,
      billTotal: cartTotal,
      isActive: true,
      orderItems: orderItemsData,
    };

    try {
      await addOrder(newOrderData, accessToken);
      //toast.success(`Order created successfully.`);
      deliveryAddressElement.value = "";
      clearCart();
      showHideOrder(true);
      handleStripeCheckout(newOrderData.orderId);
    } catch (error) {
      console.error("error:", error);
      toast.error(`Failed`);
    }
  };

  const handleStripeCheckout = async (orderId: string) => {
    try {
      const response = await fetch("/api/stripeCheckout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // PASS YOUR VALUES HERE
        body: JSON.stringify({
          items: cartItems,
          orderId: orderId,
        }),
      });

      const data = await response.json();

      if (data.url) {
        // Redirect the user to Stripe's Hosted Checkout page
        window.location.href = data.url;
      } else {
        toast.error("Checkout failed to initialize");
      }
    } catch (error) {
      console.error("Stripe Error:", error);
      toast.error("Payment system is currently unavailable");
    }
  };

  const formattedOrderDate = new Date(
    orderToView ? new Date(orderToView.orderDate) : new Date()
  ).toLocaleDateString("en-GB");

  return (
    <>
      <div className="w-full h-screen fixed top-0 right-0 bg-gray-600/75 z-20 p-50 pt-10 overflow-y-auto">
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          {/* Header */}
          {/* Header Section */}
          <div className="bg-white px-6 py-4 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800">
              Order Summary{" "}
              {viewMode == "view" && ` - #${orderToView?.orderId}`}
            </h2>
            {viewMode == "view" && (
              <h2 className="text-lg font-semibold text-gray-800">
                {formattedOrderDate}
              </h2>
            )}
          </div>

          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
              <span className="w-2 h-6 bg-lime-500 rounded-full mr-2"></span>
              Order Items
            </h3>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 font-semibold text-gray-600">Item</th>
                    <th className="py-3 font-semibold text-gray-600 text-center">
                      Quantity
                    </th>
                    <th className="py-3 font-semibold text-gray-600 text-right">
                      Unit Price
                    </th>
                    <th className="py-3 font-semibold text-gray-600 text-right">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {viewMode === "submit" &&
                    cartItems.map((item) => {
                      const itemTotal = item.price * item.quantity;

                      return (
                        <tr key={item.id} className="hover:bg-gray-50/50">
                          <td className="py-1 text-gray-800 font-medium">
                            {item.name}
                          </td>
                          <td className="py-1 text-gray-600 text-center">
                            {item.quantity}
                          </td>
                          <td className="py-1 text-gray-600 text-right">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="py-1 text-gray-900 font-semibold text-right">
                            ${itemTotal.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  {viewMode === "view" &&
                    orderItemsToView?.map((item) => {
                      const itemTotal = item.unitprice * item.quantity;

                      return (
                        <tr key={item.prodId} className="hover:bg-gray-50/50">
                          <td className="py-1 text-gray-800 font-medium">
                            {item.prodName}
                          </td>
                          <td className="py-1 text-gray-600 text-center">
                            {item.quantity}
                          </td>
                          <td className="py-1 text-gray-600 text-right">
                            ${item.unitprice.toFixed(2)}
                          </td>
                          <td className="py-1 text-gray-900 font-semibold text-right">
                            ${itemTotal.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end border-t border-gray-100 pt-4 mb-8">
              <div className="text-right">
                <span className="text-gray-500 text-sm uppercase tracking-wider font-bold">
                  Total Amount
                </span>
                <div className="text-3xl font-extrabold text-lime-600">
                  ${displayTotal.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <label
                htmlFor="dAddress"
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                  <span className="w-2 h-6 bg-lime-500 rounded-full mr-2"></span>
                  Delivery Address
                </h3>

                {viewMode == "view" && `${orderToView?.deliveryaddress}`}
              </label>
              {viewMode == "submit" && (
                <textarea
                  id="dAddress"
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-all resize-none placeholder:text-gray-400"
                  placeholder="Please enter your full delivery address here..."
                ></textarea>
              )}
            </div>

            <div className="flex gap-4 justify-end">
              <button
                type="button"
                className="px-6 py-2 border-2 border-gray-300 text-gray-600 font-bold rounded-lg hover:bg-gray-50 transition-all cursor-pointer"
                onClick={() => showHideOrder(true)}
              >
                Cancel
              </button>
              {viewMode == "submit" && (
                <button
                  type="button"
                  className="px-8 py-2 bg-lime-500 hover:bg-lime-600 text-white font-bold rounded-lg shadow-lg shadow-lime-200 transition-all cursor-pointer"
                  onClick={() => submitOrder()}
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderSummery;
