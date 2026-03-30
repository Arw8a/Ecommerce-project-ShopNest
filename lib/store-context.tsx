"use client";

import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import { translations } from "./data";

// Types
export interface CartItem {
  id: string;
  name: { ar: string; en: string };
  price: number;
  image: string;
  quantity: number;
}

export interface WishlistItem {
  id: string;
  name: { ar: string; en: string };
  price: number;
  image: string;
}

interface StoreState {
  cart: CartItem[];
  wishlist: WishlistItem[];
  language: "ar" | "en";
  theme: "light" | "dark";
}

type Action =
  | { type: "ADD_TO_CART"; payload: CartItem }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "ADD_TO_WISHLIST"; payload: WishlistItem }
  | { type: "REMOVE_FROM_WISHLIST"; payload: string }
  | { type: "SET_LANGUAGE"; payload: "ar" | "en" }
  | { type: "SET_THEME"; payload: "light" | "dark" }
  | { type: "LOAD_STATE"; payload: StoreState };

interface StoreContextType {
  state: StoreState;
  dispatch: React.Dispatch<Action>;
  t: (key: string) => string;
  cartTotal: number;
  cartCount: number;
  wishlistCount: number;
  isInWishlist: (id: string) => boolean;
}

const initialState: StoreState = {
  cart: [],
  wishlist: [],
  language: "ar",
  theme: "light",
};

function storeReducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cart.find((item) => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, action.payload],
      };
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    case "UPDATE_QUANTITY":
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter((item) => item.id !== action.payload.id),
        };
      }
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };
    case "ADD_TO_WISHLIST": {
      const exists = state.wishlist.find((item) => item.id === action.payload.id);
      if (exists) {
        return state;
      }
      return {
        ...state,
        wishlist: [...state.wishlist, action.payload],
      };
    }
    case "REMOVE_FROM_WISHLIST":
      return {
        ...state,
        wishlist: state.wishlist.filter((item) => item.id !== action.payload),
      };
    case "SET_LANGUAGE":
      return {
        ...state,
        language: action.payload,
      };
    case "SET_THEME":
      return {
        ...state,
        theme: action.payload,
      };
    case "LOAD_STATE":
      return action.payload;
    default:
      return state;
  }
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem("store-state");
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        // Ensure wishlist exists in loaded state
        if (!parsed.wishlist) {
          parsed.wishlist = [];
        }
        dispatch({ type: "LOAD_STATE", payload: parsed });
      } catch {
        // Ignore parsing errors
      }
    }
  }, []);

  // Save state to localStorage on change
  useEffect(() => {
    localStorage.setItem("store-state", JSON.stringify(state));
    
    // Update document direction and theme
    document.documentElement.dir = state.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = state.language;
    
    if (state.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state]);

  // Translation function
  const t = (key: string): string => {
    const trans = translations[state.language] as Record<string, string>;
    return trans[key] || key;
  };

  // Calculate cart total
  const cartTotal = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate cart count
  const cartCount = state.cart.reduce((count, item) => count + item.quantity, 0);

  // Wishlist count
  const wishlistCount = state.wishlist.length;

  // Check if item is in wishlist
  const isInWishlist = (id: string): boolean => {
    return state.wishlist.some((item) => item.id === id);
  };

  return (
    <StoreContext.Provider value={{ state, dispatch, t, cartTotal, cartCount, wishlistCount, isInWishlist }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
