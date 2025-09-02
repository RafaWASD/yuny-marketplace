import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// Tipos
export type User = {
  id: string;
  name: string;
  email: string;
  points: number;
};

export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

interface GlobalContextType {
  user: User | null;
  setUser: (u: User | null) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function useGlobal() {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error('useGlobal debe usarse dentro de GlobalProvider');
  return ctx;
}

export function GlobalProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  function addToCart(item: CartItem) {
    setCart((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
  }

  function removeFromCart(id: number) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <GlobalContext.Provider value={{ user, setUser, cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </GlobalContext.Provider>
  );
}
