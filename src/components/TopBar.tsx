"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/lib/CartContext";
import CartDetals from "@/components/CartDetails";
import OrderSummery from "@/components/OrderSummery";
import { FaCartShopping } from "react-icons/fa6";
import { useUser, getAccessToken } from "@auth0/nextjs-auth0/client";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
interface TopBarProps {
  barLocation: string;
}

const TopBar: React.FC<TopBarProps> = ({ barLocation }) => {
  const {
    cartCount,
    cartTotal,
    cartItems,
    detailedView,
    orderView,
    showHideDetails,
    showHideOrder,
  } = useCart();
  const [isClient, setIsClient] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { user } = useUser();
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("status");

  useEffect(() => {
    setIsClient(true);
    user?.name === "admin@admin.com" && setIsAdmin(true);
    // paymentStatus && toast.success(`Order created successfully.`);
  }, [user]);

  const cartText = isClient
    ? `${cartCount} Items - $${cartTotal.toFixed(2)}`
    : "Loading cart...";

  return (
    <div className="flex flex-col w-full" role="banner">
      <div className="flex flex-row justify-between gap-4 items-center bg-lime-500 border-b-2 border-b-lime-600 px-10 py-10">
        <div className="flex flex-row justify-start gap-4 items-center">
          <h1 className="text-4xl font-semibold text-black dark:text-zinc-50">
            My Shop.
          </h1>
        </div>
        <div className="flex flex-row justify-end gap-4 items-center">
          {!user ? (
            <div>
              <a
                href="/auth/login?audience=https://localhost:7215/api/Orders"
                className="cursor-pointer"
              >
                <button
                  type="button"
                  role="button"
                  className="self-center rounded bg-lime-500 hover:bg-lime-600 text-white font-semibold py-2 px-4 text-center cursor-pointer"
                >
                  Log In
                </button>
              </a>{" "}
            </div>
          ) : (
            <>
              {barLocation === "root" && (
                <>
                  <div>
                    <div
                      className="self-center rounded bg-lime-500 hover:bg-lime-600 text-white font-semibold py-2 px-4 text-center cursor-pointer"
                      onClick={() => showHideDetails(false)}
                    >
                      <FaCartShopping className="inline text-2xl" />
                      <sup data-testid="cartTextLabel" className="pl-2">
                        {cartText}
                      </sup>
                    </div>
                  </div>

                  {isAdmin && (
                    <div>
                      <a href="/manageProducts" className="cursor-pointer">
                        <button
                          type="button"
                          className="self-center rounded bg-lime-500 hover:bg-lime-600 text-white font-semibold py-2 px-4 text-center cursor-pointer"
                        >
                          Manage Products
                        </button>
                      </a>
                    </div>
                  )}

                  <div>
                    <a href="/orders" className="cursor-pointer">
                      <button
                        type="button"
                        className="self-center rounded bg-lime-500 hover:bg-lime-600 text-white font-semibold py-2 px-4 text-center cursor-pointer"
                      >
                        {isAdmin ? "View Orders" : "My Orders"}
                      </button>
                    </a>
                  </div>
                </>
              )}
              {barLocation != "root" && (
                <>
                  <div>
                    <a href="/" className="cursor-pointer">
                      <button
                        type="button"
                        className="self-center rounded bg-lime-500 hover:bg-lime-600 text-white font-semibold py-2 px-4 text-center cursor-pointer"
                      >
                        {isAdmin ? "Home" : "Continue Shopping"}
                      </button>
                    </a>
                  </div>
                </>
              )}
              <div>
                <a href="/auth/logout" className="cursor-pointer">
                  <button
                    type="button"
                    className="self-center rounded bg-lime-500 hover:bg-lime-600 text-white font-semibold py-2 px-4 text-center cursor-pointer"
                  >
                    Log Out
                  </button>
                </a>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="flex flex-row justify-end gap-4">
        {detailedView && (
          <div className="w-[40%] fixed top-0 right-0 mt-4 mr-8 z-10">
            <CartDetals />
          </div>
        )}
        {orderView && barLocation === "root" && (
          <OrderSummery viewMode="submit" />
        )}
      </div>
    </div>
  );
};

export default TopBar;
