import { createContext, useContext, useState } from 'react';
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
  // Global modal control for login
  showLoginModal: boolean;
  openLoginModal: (returnTo?: string) => void;
  closeLoginModal: () => void;
  // Set the return path without opening the modal (used when header navigates to /login)
  setLoginReturnTo: (returnTo?: string | null) => void;
  // If set, after successful login the app should redirect to this path
  loginReturnTo: string | null;
  clearLoginReturnTo: () => void;
  // Preserve BuyPoints input across login
  preservedBuyPoints: number | null;
  setPreservedBuyPoints: (n: number | null) => void;
  clearPreservedBuyPoints: () => void;
  // Helper to logout and clear user-related state
  logout: () => void;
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
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginReturnTo, setLoginReturnToState] = useState<string | null>(null);
  const [preservedBuyPoints, setPreservedBuyPointsState] = useState<number | null>(null);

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

  function openLoginModal(returnTo?: string) {
    if (returnTo) setLoginReturnToState(returnTo);
    setShowLoginModal(true);
  }

  function setLoginReturnTo(returnTo?: string | null) {
    setLoginReturnToState(returnTo || null);
  }

  function closeLoginModal() {
    setShowLoginModal(false);
  }

  function clearLoginReturnTo() {
    setLoginReturnToState(null);
  }

  function setPreservedBuyPoints(n: number | null) {
    setPreservedBuyPointsState(n);
  }

  function clearPreservedBuyPoints() {
    setPreservedBuyPointsState(null);
  }

  function logout() {
    setUser(null);
    clearCart();
    clearPreservedBuyPoints();
  }

  return (
    <GlobalContext.Provider value={{
      user,
      setUser,
      cart,
      addToCart,
      removeFromCart,
      clearCart,
  showLoginModal,
  openLoginModal,
  closeLoginModal,
  setLoginReturnTo,
  loginReturnTo,
  clearLoginReturnTo,
  preservedBuyPoints: preservedBuyPoints,
  setPreservedBuyPoints,
  clearPreservedBuyPoints,
  logout,
    }}>
      {children}
    </GlobalContext.Provider>
  );
}
