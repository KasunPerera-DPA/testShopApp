"use client";

import React, { createContext, useContext, useMemo, ReactNode } from "react";
import useLocalStorage from "@/lib/hooks/useLocalStorage";
import { CartItem, CartContextType } from "@/lib/types";

// Create a context with a default value of undefined, and assert the type.
const CartContext = createContext<CartContextType | undefined>(undefined);

// 1. Custom hook to use the cart easily and enforce type checking
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

// 2. The Provider Component
interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  // Initialize cart state as an array of CartItem
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>(
    "nextjs-cart-state",
    []
  );

  const [detailedView, setDetailedView] = React.useState(false);

  const [orderView, setOrderView] = React.useState(false);

  // --- Cart Action Functions ---

  const addItemToCart = (product: Omit<CartItem, "quantity">) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new item with initial quantity of 1
        return [...currentItems, { ...product, quantity: 1 }];
      }
    });
  };

  const showHideDetails = (currentStatus: boolean) => {
    if (currentStatus) {
      setDetailedView(false);
    } else {
      setDetailedView(true);
    }
  };

  const showHideOrder = (currentStatus: boolean) => {
    if (currentStatus) {
      setOrderView(false);
    } else {
      setOrderView(true);
    }
  };

  const removeItemFromCart = (productId: string) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      // If quantity is set to 0 or less, remove the item
      removeItemFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity: quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // --- Derived Values ---

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );

  // The context value object, typed as CartContextType
  const contextValue: CartContextType = {
    cartItems,
    cartCount,
    cartTotal,
    detailedView,
    orderView,
    addItemToCart,
    removeItemFromCart,
    updateQuantity,
    showHideDetails,
    showHideOrder,
    clearCart,
  };

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
}
