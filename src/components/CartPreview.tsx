import { useGlobal } from '../context/GlobalContext';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';

export default function CartPreview({ onClose }: { onClose: () => void }) {
  const { cart } = useGlobal();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
  <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
  <div className="text-purple-600 p-4 border-b-2 font-bold text-lg flex justify-between items-center">
        Carrinho
        <button onClick={onClose} className="text-gray-400 hover:text-purple-600 text-xl">×</button>
      </div>
  <div className="p-4 max-h-64 overflow-y-auto">
        {cart.length === 0 ? (
          <div className="text-purple-600 text-center py-8">Seu carrinho está vazio</div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <img src={item.image} alt={item.name} className="w-10 h-10 object-contain rounded bg-gray-100" />
                <div>
                  <div className="font-medium text-sm text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-500">Qtd: {item.quantity}</div>
                </div>
              </div>
              <div className="font-semibold text-sm text-gray-500">{(item.price * item.quantity).toLocaleString('en-US')} pontos</div>
            </div>
          ))
        )}
      </div>
      <div className="p-4 border-t flex flex-col gap-2 bg-gray-50">
        <div className="flex justify-between font-bold text-base text-gray-500">
          <span>Total:</span>
          <span>{total.toLocaleString('en-US')} pontos</span>
        </div>
        <Link to="/cart">
          <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">Ver carrinho</Button>
        </Link>
      </div>
    </div>
  );
}
