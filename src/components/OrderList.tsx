"use client";

import React, { useState, useEffect } from "react";
import { getOrders, getOrdersByUser } from "@/lib/orderService";
import { OrderItemsDto, OrdersDto } from "@/lib/types";
import { useUser, getAccessToken } from "@auth0/nextjs-auth0/client";
import { FaMaximize } from "react-icons/fa6";
import OrderSummery from "./OrderSummery";
import { useCart } from "@/lib/CartContext";
import { getItemsByOrderId } from "@/lib/orderItemsService";

interface OrderListProps {}

const OrderList: React.FC<OrderListProps> = ({}) => {
  const { orderView, showHideOrder } = useCart();
  const [activeorder, setActiveOrder] = useState<OrdersDto>();
  // State for storing the list of orders and ites
  const [orders, setOrders] = useState<OrdersDto[]>([]);
  const [items, setItems] = useState<OrderItemsDto[]>([]);
  // State for tracking the loading status
  const [isLoading, setIsLoading] = useState<boolean>(true);
  // State for handling potential errors
  const [error, setError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const { user } = useUser();
  const userId = user?.email || "";
  const [accessToken, setAccessToken] = useState<string | undefined>();

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    async function getToken() {
      try {
        const accessToken = await getAccessToken();
        setAccessToken(accessToken);
      } catch (err) {}
    }

    getToken();

    async function fetchOrders() {
      setIsLoading(true); // Start loading
      setError(null); // Clear previous errors

      try {
        if (user?.name && user?.name == "admin@admin.com") {
          setIsAdmin(true);
          const orderList = await getOrders(accessToken);
          setOrders(orderList ? orderList : []); // Set the retrieved data
        } else {
          const orderList = await getOrdersByUser(userId, accessToken);
          setOrders(orderList ? orderList : []); // Set the retrieved data
        }
      } catch (err) {
        // Handle the error from the service function
        setError((err as Error).message || "An unknown error occurred.");
      } finally {
        setIsLoading(false); // Stop loading regardless of success or failure
      }
    }

    async function fetchOrderItems() {
      setIsLoading(true); // Start loading
      setError(null); // Clear previous errors

      try {
        const itemList = await getItemsByOrderId(activeorder?.orderId || "");
        setItems(itemList ? itemList : []); // Set the retrieved data
      } catch (err) {
        // Handle the error from the service function
        setError((err as Error).message || "An unknown error occurred.");
      } finally {
        setIsLoading(false); // Stop loading regardless of success or failure
      }
    }

    user && fetchOrders();
    activeorder && fetchOrderItems();
  }, [userId, activeorder, accessToken]);

  if (isLoading) {
    return <div className="loading-message">Loading products...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  if (orders.length === 0) {
    return <div className="empty-message">No products found.</div>;
  }

  const showItems = (order: OrdersDto) => {
    showHideOrder(false);
    setActiveOrder(order);
  };

  return (
    <>
      <div className="p-8 w-full max-w-6xl mx-auto">
        <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-lime-400/70">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Ordered By
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Delivery Address
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  View Items
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.orderId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(order.orderDate).toLocaleDateString("en-GB")}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-700">
                    $ {order.billTotal.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {order.userId}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {order.deliveryaddress}
                  </td>
                  <td
                    className="flex justify-center items-center px-6 py-4 text-lg text-gray-600 cursor-pointer hover:text-lime-500"
                    onClick={() => showItems(order)}
                  >
                    <FaMaximize />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {orderView && (
        <OrderSummery
          viewMode="view"
          orderToView={activeorder}
          orderItemsToView={items}
        />
      )}
    </>
  );
};

export default OrderList;
