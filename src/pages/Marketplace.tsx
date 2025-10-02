import ProductCard from "../components/Card";
import FilterBar from "../components/FilterBar";
import SearchBar from "../components/SearchBar";
import { useState, useMemo, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { fetchProducts } from '../api/products';
import type { Product } from '../api/products';

export default function MarketplacePage() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { setCategories, selectedCategory, setSelectedCategory } = useGlobal();
  const [productos, setProductos] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchProducts()
      .then(products => {
        setProductos(products);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Erro ao carregar os produtos');
        setLoading(false);
      });
  }, []);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    productos.forEach((p) => (p.tags || []).forEach((t: string) => set.add(t)));
    return Array.from(set).sort();
  }, [productos]);

  // Set categories only once when component mounts
  useEffect(() => {
    setCategories(allTags);
    // Cleanup when unmounting
    return () => {
      setCategories([]);
      setSelectedCategory(null);
    };
  }, []); // Empty dependency array - only run on mount/unmount

  const filtered = useMemo(() => {
    let results = productos;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter((p) => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        (p.tags || []).some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (selectedCategory) {
      results = results.filter((p) => (p.tags || []).includes(selectedCategory));
    }

    // Filter by tags only if filters are visible
    if (showFilters && selectedTags && selectedTags.length > 0) {
      results = results.filter((p) => (p.tags || []).some((t: string) => selectedTags.includes(t)));
    }

    return results;
  }, [productos, selectedTags, selectedCategory, searchQuery]);

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="text-red-600 font-medium text-lg">{error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-center items-center mb-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-yuny-gradient">Marketplace Yuny</h2>
          <p className="mt-1 text-xl text-gray-600">
            Troque seus pontos por produtos incríveis, cashback e experiências únicas
          </p>
        </div>
      </div>

      <SearchBar 
        onSearch={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        selectedCategory={selectedCategory || ""}
        onToggleFilters={() => setShowFilters(prev => !prev)}
        showFilters={showFilters}
      />
      
      {showFilters && (
        <FilterBar tags={allTags} selected={selectedTags} onChange={setSelectedTags} />
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-64"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              image={p.image}
              name={p.name}
              description={p.description}
              price={p.price}
              tags={p.tags}
            />
          ))}
        </div>
      )}
    </section>
  );
}
