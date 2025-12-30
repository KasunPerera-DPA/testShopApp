"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/lib/CartContext";
import { CartItem } from "@/lib/types";
import toast from "react-hot-toast";

interface CartDetalsProps {}

const CartDetals: React.FC<CartDetalsProps> = ({}) => {
  const {
    cartCount,
    cartTotal,
    cartItems,
    showHideDetails,
    showHideOrder,
    addItemToCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleQuantityChange = (item: CartItem, delta: 1 | -1) => {
    // Logic to update cart context
    delta > 0
      ? addItemToCart(item)
      : updateQuantity(item.id, item.quantity - 1);
  };

  const handleItemRemove = (item: CartItem, quantity: number) => {
    // Logic to update cart context
    updateQuantity(item.id, 0);
  };

  return (
    <>
      <div className="w-full bg-white border border-gray-200 shadow-xl rounded-lg p-6">
        {/* Header */}
        <div className="flex flex-row gap-4 justify-between ">
          <h2 className="text-2xl font-semibold text-gray-900">Cart Items</h2>
          <h2
            className="text-2xl font-semibold text-gray-900 cursor-pointer"
            onClick={() => showHideDetails(true)}
          >
            X
          </h2>
        </div>
        <div className="flex flex-row gap-8 justify-left mb-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900 ">
            Count : {cartCount}
          </h2>
          <h2 className="text-lg font-semibold text-gray-900 ">
            Total : ${cartTotal.toFixed(2)}
          </h2>
        </div>

        {/* List of Items */}
        <div className="space-y-4 max-h-76 overflow-y-auto">
          {cartItems.map((item) => {
            const itemTotal = item.price * item.quantity;

            return (
              <div
                key={item.id}
                className="grid grid-cols-3 gap-4 justify-between py-2 border-b border-gray-300 last:border-b-0"
              >
                <div>
                  <h3 className="text-base font-medium text-gray-900">
                    {item.name}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
                <div>
                  <div className="flex justify-start space-x-6 mt-2">
                    <div className="flex border border-green-700 rounded-md overflow-hidden">
                      <button
                        onClick={() => handleQuantityChange(item, -1)}
                        disabled={item.quantity <= 1}
                        className="p-1 px-3 text-green-700 hover:bg-green-50 disabled:opacity-50 transition"
                      >
                        &ndash;
                      </button>
                      <span className="w-8 text-center py-1 text-sm font-medium border-x border-green-700 bg-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item, 1)}
                        className="p-1 px-3 text-green-700 hover:bg-green-50 transition"
                      >
                        +
                      </button>
                    </div>
                    {/* Trash icon/Remove CTA can be added here if needed */}
                  </div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    ${itemTotal.toFixed(2)}
                  </div>
                  <button
                    className="text-xs text-gray-500 hover:text-green-700 transition mt-1"
                    onClick={() => handleItemRemove(item, item.quantity)}
                  >
                    Remove from Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Checkout Button */}
        <button
          type="button"
          className="w-full mt-6 bg-lime-500 hover:bg-lime-600 text-white font-bold py-3 rounded-md transition text-lg"
          onClick={() =>
            cartTotal > 0
              ? showHideOrder(false)
              : toast.error("Your cart is empty!")
          }
        >
          CheckOut
        </button>
        <button
          type="button"
          className="w-full mt-3 bg-lime-500 hover:bg-lime-600 text-white font-bold py-3 rounded-md transition text-lg"
          onClick={() => clearCart()}
        >
          Clear Cart
        </button>
      </div>
    </>
  );
};

export default CartDetals;
