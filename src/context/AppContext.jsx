import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AppContext = createContext(null);

const STORAGE_KEY = "bluewave_app_state_v1";

const getInitialState = () => {
  if (typeof window === "undefined") {
    return { cart: [], favorites: [] };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { cart: [], favorites: [] };
    }
    const parsed = JSON.parse(raw);
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
    };
  } catch {
    return { cart: [], favorites: [] };
  }
};

export function AppProvider({ children }) {
  const [{ cart, favorites }, setState] = useState(getInitialState);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, favorites }));
  }, [cart, favorites]);

  const addToCart = (item) => {
    setState((prev) => {
      const existing = prev.cart.find((entry) => entry.id === item.id);
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((entry) =>
            entry.id === item.id
              ? { ...entry, quantity: entry.quantity + (item.quantity || 1) }
              : entry
          ),
        };
      }
      return {
        ...prev,
        cart: [...prev.cart, { ...item, quantity: item.quantity || 1 }],
      };
    });
  };

  const updateCartQuantity = (id, quantity) => {
    setState((prev) => {
      if (quantity <= 0) {
        return { ...prev, cart: prev.cart.filter((item) => item.id !== id) };
      }
      return {
        ...prev,
        cart: prev.cart.map((item) =>
          item.id === id ? { ...item, quantity } : item
        ),
      };
    });
  };

  const removeFromCart = (id) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.id !== id),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const addToFavorites = (item) => {
    setState((prev) => {
      const exists = prev.favorites.some((entry) => entry.id === item.id);
      if (exists) return prev;
      return { ...prev, favorites: [...prev.favorites, item] };
    });
  };

  const removeFromFavorites = (id) => {
    setState((prev) => ({
      ...prev,
      favorites: prev.favorites.filter((item) => item.id !== id),
    }));
  };

  const value = useMemo(
    () => ({
      cart,
      favorites,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      addToFavorites,
      removeFromFavorites,
    }),
    [cart, favorites]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}

export default AppContext;
