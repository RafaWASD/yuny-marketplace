import { useState } from 'react';

type Category = {
  id: string;
  label: string;
  icon?: string;
};

const categories: Category[] = [
  { id: "", label: "Todas as Categorias" },
  { id: "cashback", label: "Cashback", icon: "💰" },
  { id: "produtos", label: "Produtos", icon: "🛍️" },
  { id: "vale-compras", label: "Vale Compras", icon: "🎫" },
  { id: "experiencias", label: "Experiências", icon: "⭐" }
];

interface SearchBarProps {
  onSearch: (query: string) => void;
  onCategoryChange: (category: string | null) => void;
  selectedCategory: string;
  onToggleFilters: () => void;
  showFilters: boolean;
}

export default function SearchBar({ onSearch, onCategoryChange, selectedCategory, onToggleFilters, showFilters }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  const getCategoryButtonClass = (categoryId: string) => {
    const base = "px-4 py-2 rounded-lg flex items-center gap-2";
    return categoryId === selectedCategory
      ? `${base} bg-purple-100 text-purple-700 font-medium`
      : `${base} bg-white border border-gray-200 text-gray-600 hover:bg-gray-50`;
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            type="text"
            value={query}
            placeholder="Buscar produtos, cashback, experiências..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-gray-900 placeholder-gray-500"
            onChange={handleInputChange}
          />
        </div>

        <div className="relative">
          <select
            className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-purple-400 focus:border-transparent text-gray-900"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-gray-400">
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        <button
          onClick={onToggleFilters}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200 ${
            showFilters
              ? "bg-purple-100 border border-purple-200 text-purple-700 hover:bg-purple-50"
              : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
          }`}
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
          </svg>
          Filtros {showFilters ? "(Ativos)" : ""}
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={getCategoryButtonClass(category.id)}
          >
            {category.icon && (
              <span className="w-5 h-5 flex items-center justify-center">
                {category.icon}
              </span>
            )}
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}
