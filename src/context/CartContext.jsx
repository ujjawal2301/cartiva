"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
} from "react";

const CartContext = createContext();

const EMPTY_CART = [];
let cachedCart;

const listeners = new Set();

// Read cart from localStorage
function getCartSnapshot() {
  if (typeof window === "undefined") return EMPTY_CART;

  if (cachedCart !== undefined) return cachedCart;

  try {
    const savedCart = localStorage.getItem("cart");
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];

    cachedCart = Array.isArray(parsedCart) ? parsedCart : [];
  } catch {
    cachedCart = EMPTY_CART;
  }

  return cachedCart;
}

// Server and initial hydration snapshot
function getServerSnapshot() {
  return EMPTY_CART;
}

// Subscribe to cart changes
function subscribe(callback) {
  listeners.add(callback);

  const handleStorageChange = (event) => {
    if (event.key === "cart" || event.key === null) {
      cachedCart = undefined;
      callback();
    }
  };

  window.addEventListener("storage", handleStorageChange);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorageChange);
  };
}

// Update localStorage and notify React
function saveCart(newCart) {
  cachedCart = newCart;

  localStorage.setItem("cart", JSON.stringify(newCart));

  listeners.forEach((callback) => callback());
}

export function CartProvider({ children }) {
  const cart = useSyncExternalStore(
    subscribe,
    getCartSnapshot,
    getServerSnapshot
  );

  // Add product to cart
  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      saveCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      saveCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Update product quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    saveCart(
      cart.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    saveCart(
      cart.filter((item) => item.id !== productId)
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}