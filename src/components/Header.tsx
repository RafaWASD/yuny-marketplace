// Si tienes un componente Button, importa aquí. Si no, usa un botón estándar.
// import { Button } from '@/components/ui/button';
import { Search, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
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
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* Si tienes un componente Button, reemplaza el siguiente botón */}
            <button className="text-purple-600 border border-purple-600 hover:bg-purple-50 px-4 py-2 rounded-lg font-semibold">Criar Conta</button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold">Fazer Login</button>
            <button className="p-2 text-gray-600 hover:text-purple-600">
              <User className="h-6 w-6" />
            </button>
            <button className="p-2 text-gray-600 hover:text-purple-600">
              <ShoppingCart className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="border-t border-gray-200">
          <div className="flex space-x-8 py-4">
            <Link to="/" className="text-gray-800 hover:text-purple-600 font-medium">Inicio</Link>
            {/* <a href="#pontos" className="text-gray-700 hover:text-purple-600 font-medium">Tipos de Pontos</a> */}
            {/* <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Juntar Pontos</a> */}
            {/* <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Marketplace</a> */}
            {/* <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Conversões</a> */}
            <Link to="/buy-points" className="text-gray-800 hover:text-purple-600 font-medium">Comprar Pontos</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
