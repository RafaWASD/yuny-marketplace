import { useState, useRef, useEffect } from 'react';
import { Button } from "./ui/button";
import { Search, ShoppingCart, User } from 'lucide-react';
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

  // Cierra el preview si se hace click fuera
  // Cierra el preview si se hace click fuera (carrito o usuario)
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
    // Solo manejar el click fuera para cerrar el preview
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
    // ...existing code...
    // Compensar el ancho del scrollbar en el contenedor principal
    if (headerContainerRef.current) {
      if (showCart || showUser) {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        const bodyHasHidden = getComputedStyle(document.body).overflow === 'hidden';
        if (bodyHasHidden && scrollbarWidth > 0) {
          headerContainerRef.current.style.paddingRight = `${scrollbarWidth}px`;
        }
      } else {
        headerContainerRef.current.style.paddingRight = '';
      }
    }
  }, [showCart, showUser]);

  return (
    <header className="bg-white shadow-sm border-b">
      <div ref={headerContainerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="flex items-center justify-between h-16 relative overflow-visible" style={{ minHeight: '4rem' }}>
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-purple-600">
              YunY
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Busque por produtos e serviços YunY"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black placeholder-gray-400"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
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
                  className="border-purple-600 text-purple-600 bg-white hover:bg-purple-50 hover:text-purple-700 border px-4 py-2"
                  style={{ borderWidth: 1, backgroundColor: '#fff' }}
                onClick={() => navigate('/register')}                >
                  Criar Conta
                </Button>
                <Button
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2"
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
              className="p-2 text-gray-600 hover:text-purple-600 relative"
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
              className={`p-2 text-gray-600 hover:text-purple-600 relative${showCart ? '' : ''}`}
              aria-label="Ver carrinho"
              onClick={() => setShowCart((v) => !v)}
            >
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow">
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
            {/* <a href="#pontos" className="text-gray-700 hover:text-purple-600 font-medium">Tipos de Pontos</a> */}
            {/* <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Juntar Pontos</a> */}
            {/* <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Marketplace</a> */}
            {/* <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Conversões</a> */}
            <NavLink
              to="/buy-points"
              className={({ isActive }) =>
                `font-medium text-gray-800 hover:text-purple-600 transition-colors duration-150 ${isActive ? 'text-purple-600' : ''}`
              }
            >
              Comprar Pontos
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
