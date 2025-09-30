import { useState, useRef, useEffect, Suspense, lazy } from 'react';

const LazyHamburger = lazy(() => import('./HamburgerFilter'));
import { Button } from "./ui/button";
import { ShoppingCart, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import CartPreview from './CartPreview';
import UserPreview from './UserPreview';

export default function Header() {
  const navigate = useNavigate();
  const [showCart, setShowCart] = useState(false);
  const cartBtnRef = useRef<HTMLButtonElement>(null);
  const cartPreviewRef = useRef<HTMLDivElement>(null);
  const { user, cart, setLoginReturnTo, setPreservedBuyPoints } = useGlobal();
  const [showUser, setShowUser] = useState(false);
  const userBtnRef = useRef<HTMLButtonElement>(null);
  const userPreviewRef = useRef<HTMLDivElement>(null);

  // Close the preview when clicking outside
  // Close the preview when clicking outside (cart or user)
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        cartPreviewRef.current &&
        !cartPreviewRef.current.contains(e.target as Node) &&
        cartBtnRef.current &&
        !cartBtnRef.current.contains(e.target as Node)
      ) {
        setShowCart(false);
      }
      if (
        userPreviewRef.current &&
        !userPreviewRef.current.contains(e.target as Node) &&
        userBtnRef.current &&
        !userBtnRef.current.contains(e.target as Node)
      ) {
        setShowUser(false);
      }
    }
  // Only handle outside clicks to close the preview
    if (showCart || showUser) {
      document.addEventListener('mousedown', handleClick);
    } else {
      document.removeEventListener('mousedown', handleClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, [showCart, showUser]);

  // Ref para el contenedor principal
  const headerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showCart || showUser) {
      document.body.style.touchAction = 'none'; // Just prevent scrolling on mobile
    } else {
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.touchAction = '';
    };
  }, [showCart, showUser]);

  return (
    <header className="bg-white shadow-sm border-b">
      <div ref={headerContainerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="flex items-center justify-between h-16 relative" style={{ minHeight: '4rem' }}>
          {/* Logo and hamburger filter */}
          <div className="flex items-center">
            {/* Hamburger filter for selecting category */}
            <div className="mr-2">
              <Suspense fallback={null}>
                <LazyHamburger />
              </Suspense>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-lg bg-yuny-gradient flex items-center justify-center mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap w-5 h-5 text-white"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" /></svg>
              </div>
              <div
                className="text-2xl font-bold"
                style={{
                  background: "linear-gradient(to right, hsl(262, 100%, 60%), hsl(220, 100%, 60%))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}
              >
                YunY
              </div>
            </div>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold text-sm ml-2">
                <span>Pontos:</span>
                <span>{user.points.toLocaleString('pt-BR')}</span>
              </div>
            )}
            
            {!user && (
              <>
                <Button
                  className="border-[#7C3AED] text-[#7C3AED] bg-white hover:bg-opacity-5 hover:text-[#6D28D9] border px-4 py-2"
                  style={{ borderWidth: 1, backgroundColor: '#fff' }}
                onClick={() => navigate('/register')}                >
                  Criar Conta
                </Button>
                <Button
                  className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 py-2"
                  style={{ backgroundColor: '#9333ea', color: 'white' }}
                  onClick={() => {
                    // remember where we came from so login page can return
                    setLoginReturnTo(window.location.pathname);
                    try {
                      if (window.location.pathname === '/buy-points') {
                        const input = document.querySelector('input[type="number"]') as HTMLInputElement | null;
                        const val = input ? Number(input.value) : null;
                        if (val && !Number.isNaN(val)) setPreservedBuyPoints(val);
                      }
                    } catch (e) {
                      // ignore DOM read failures
                    }
                    navigate('/login');
                  }}
                >
                  Fazer Login
                </Button>
              </>
            )}
            <button
              ref={userBtnRef}
              className="p-2 text-gray-600 hover:text-[#7C3AED] relative"
              aria-label="Usuário"
              onClick={() => setShowUser((v) => !v)}
            >
              <User className="h-6 w-6" />
            </button>
            {showUser && (
              <div ref={userPreviewRef} style={{ position: 'absolute', top: '110%', right: 56 }}>
                <UserPreview onClose={() => setShowUser(false)} />
              </div>
            )}
            <button
              ref={cartBtnRef}
              className={`p-2 text-gray-600 hover:text-[#7C3AED] relative${showCart ? '' : ''}`}
              aria-label="Ver carrinho"
              onClick={() => setShowCart((v) => !v)}
            >
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#7C3AED] text-white text-xs font-bold rounded-full px-2 py-0.5 shadow">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
            {showCart && (
              <div ref={cartPreviewRef} style={{ position: 'absolute', top: '110%', right: 0 }}>
                <CartPreview onClose={() => setShowCart(false)} />
              </div>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="border-t border-gray-200">
          <div className="flex space-x-8 py-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-medium text-gray-800 hover:text-purple-600 transition-colors duration-150 ${isActive ? 'text-purple-600' : ''}`
              }
            >
              Inicio
            </NavLink>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `font-medium text-gray-800 hover:text-purple-600 transition-colors duration-150 ${isActive ? 'text-purple-600' : ''}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/buy-points"
              className={({ isActive }) =>
                `font-medium text-gray-800 hover:text-purple-600 transition-colors duration-150 ${isActive ? 'text-purple-600' : ''}`
              }
            >
              Comprar Pontos
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `font-medium text-gray-800 hover:text-purple-600 transition-colors duration-150 ${isActive ? 'text-purple-600' : ''}`
              }
            >
              Marketplace
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
