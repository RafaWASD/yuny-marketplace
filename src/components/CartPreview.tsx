import { useGlobal } from '../context/GlobalContext';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Minus, Plus, X, ShoppingBag, Trash2 } from 'lucide-react';

export default function CartPreview({ onClose }: { onClose: () => void }) {
  const { cart, updateCartItemQuantity, removeFromCart } = useGlobal();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="fixed right-4 lg:right-[calc((100vw-80rem)/2+1rem)] top-20 w-96 bg-white rounded-xl shadow-2xl z-50 border border-gray-100">
        <div className="p-6 flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Seu carrinho está vazio</h3>
          <p className="text-gray-500 text-center">Adicione produtos para começar suas compras</p>
          <Link to="/products" onClick={onClose}>
            <Button 
              className="mt-4 bg-purple-600 text-white hover:bg-purple-700"
            >
              Ver produtos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed right-4 lg:right-[calc((100vw-80rem)/2+1rem)] top-20 w-96 bg-white rounded-xl shadow-2xl z-50 border border-gray-100">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900">Seu Carrinho ({cart.length})</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Cart Items */}
      <div className="px-6 py-4 max-h-[60vh] overflow-y-auto space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-contain rounded-lg bg-white border border-gray-100"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-900 truncate">{item.name}</h4>
              <div className="mt-1 text-purple-600 font-semibold">
                {item.price.toLocaleString('pt-BR')} pontos
              </div>
              
              {/* Quantity Controls */}
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => updateCartItemQuantity(item.id, Math.max(0, item.quantity - 1))}
                  className="p-1 hover:bg-purple-100 rounded transition-colors"
                >
                  <Minus className="w-4 h-4 text-purple-600" />
                </button>
                <span className="w-8 text-center font-medium text-gray-900">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                  className="p-1 hover:bg-purple-100 rounded transition-colors"
                >
                  <Plus className="w-4 h-4 text-purple-600" />
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-1 hover:bg-red-100 rounded ml-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
            <div className="text-right text-sm font-medium text-gray-500">
              {(item.price * item.quantity).toLocaleString('pt-BR')} pontos
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600 font-medium">Total</span>
          <span className="text-lg font-bold text-gray-900">
            {total.toLocaleString('pt-BR')} pontos
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/cart" onClick={onClose} className="w-full">
            <Button
              variant="outline"
              className="w-full border-purple-600 text-purple-600 hover:bg-purple-50"
            >
              Ver Carrinho
            </Button>
          </Link>
          <Link to="/checkout" onClick={onClose} className="w-full">
            <Button
              className="w-full bg-purple-600 text-white hover:bg-purple-700"
            >
              Finalizar
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}