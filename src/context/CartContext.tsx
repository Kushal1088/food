import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';
import type { CartItem, MenuItem } from '../types';

const STORAGE_KEY = 'pandey_dhaba_cart_v1';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; item: MenuItem }
  | { type: 'INCREMENT'; id: string }
  | { type: 'DECREMENT'; id: string }
  | { type: 'CLEAR_CART' };

function loadInitialCart(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.items)) {
      return { items: parsed.items };
    }
  } catch {
    // Ignore storage errors
  }
  return { items: [] };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((entry) => entry.item.id === action.item.id);
      if (existing) {
        return {
          items: state.items.map((entry) =>
            entry.item.id === action.item.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          ),
        };
      }
      return { items: [...state.items, { item: action.item, quantity: 1 }] };
    }
    case 'INCREMENT':
      return {
        items: state.items.map((entry) =>
          entry.item.id === action.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        ),
      };
    case 'DECREMENT':
      return {
        items: state.items
          .map((entry) =>
            entry.item.id === action.id
              ? { ...entry, quantity: entry.quantity - 1 }
              : entry
          )
          .filter((entry) => entry.quantity > 0),
      };
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: MenuItem) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clearCart: () => void;
  getQuantity: (id: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const totalItems = state.items.reduce((sum, entry) => sum + entry.quantity, 0);

  const value: CartContextValue = {
    items: state.items,
    totalItems,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem: (item) => dispatch({ type: 'ADD_ITEM', item }),
    increment: (id) => dispatch({ type: 'INCREMENT', id }),
    decrement: (id) => dispatch({ type: 'DECREMENT', id }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    getQuantity: (id) => state.items.find((e) => e.item.id === id)?.quantity ?? 0,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
