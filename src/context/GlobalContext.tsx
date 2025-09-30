import { createContext, useContext, useState, useEffect } from 'react';
import { safeToastSuccess } from '../utils/toast';
import * as authService from '../api/auth';
import { api } from '../api/client';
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
  updateCartItemQuantity: (id: number, quantity: number) => void;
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
  // Product category/tag filters
  categories: string[];
  setCategories: (cats: string[]) => void;
  selectedCategory: string | null;
  setSelectedCategory: (c: string | null) => void;
  clearFilters: () => void;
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
  // Initialize user from localStorage to persist session across refresh
  const [user, setUserState] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem('yuny_user');
      return raw ? JSON.parse(raw) as User : null;
    } catch (e) {
      return null;
    }
  });
  // wrapper to persist user changes
  function setUser(u: User | null) {
    try {
      if (u) localStorage.setItem('yuny_user', JSON.stringify(u));
      else localStorage.removeItem('yuny_user');
    } catch (e) {
      // ignore storage errors
    }
    setUserState(u);
  }

  // If an auth token exists but no user loaded, try to fetch /me from API
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) return;
    if (user) return; // already loaded

    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/me');
        if (!cancelled && res && res.data) {
          setUser(res.data);
        }
      } catch (e) {
        // ignore failures
      }
    })();

    return () => { cancelled = true; };
  }, [user]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginReturnTo, setLoginReturnToState] = useState<string | null>(null);
  const [preservedBuyPoints, setPreservedBuyPointsState] = useState<number | null>(null);
  const [categories, setCategoriesState] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategoryState] = useState<string | null>(null);

  function addToCart(item: CartItem) {
    setCart((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
  void safeToastSuccess('Item adicionado ao carrinho');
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

  function setCategories(cats: string[]) {
    setCategoriesState(cats || []);
  }

  function setSelectedCategory(c: string | null) {
    setSelectedCategoryState(c || null);
  }

  // useNavigate can't be called conditionally; create a small helper that uses window.history as fallback
  function _navigateTo(path: string) {
    try {
      // prefer using history api via location assign when react-router's hook is not available here
      window.history.pushState({}, '', path);
      // then dispatch a popstate so Router notices
      window.dispatchEvent(new PopStateEvent('popstate'));
    } catch (e) {
      try { window.location.href = path; } catch (e2) { /* ignore */ }
    }
  }

  function logout() {
  try { authService.logout(); } catch (e) { /* ignore */ }
    setUser(null);
    clearCart();
    clearPreservedBuyPoints();
  void safeToastSuccess('Sessão encerrada');
    // Navigate to home to avoid 404 on protected routes
    _navigateTo('/');
  }

  function clearFilters() {
    setCategories([]);
    setSelectedCategory(null);
  }

  const updateCartItemQuantity = (id: number, quantity: number) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(0, quantity) }
          : item
      ).filter(item => item.quantity > 0) // Remove items with quantity 0
    );
  };

  return (
    <GlobalContext.Provider value={{
      user,
      setUser,
      cart,
      addToCart,
      removeFromCart,
      updateCartItemQuantity,
      clearCart,
      showLoginModal,
      openLoginModal,
      closeLoginModal,
      setLoginReturnTo,
      loginReturnTo,
      clearLoginReturnTo,
      preservedBuyPoints,
      setPreservedBuyPoints,
      clearPreservedBuyPoints,
      categories,
      clearFilters,
  setCategories,
  selectedCategory,
  setSelectedCategory,
  logout,
    }}>
      {children}
    </GlobalContext.Provider>
  );
}
