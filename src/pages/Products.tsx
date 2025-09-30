import ProductCard from "../components/Card";
import FilterBar from "../components/FilterBar";
import { useState, useMemo, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { fetchProducts } from '../api/products';
import type { Product } from '../api/products';

export default function ProductsPage() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { setCategories, selectedCategory, setSelectedCategory } = useGlobal();
  const [productos, setProductos] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchProducts()
      .then(products => {
        setProductos(products);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Error al cargar los productos');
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
    // If a single category is selected globally, use it
    if (selectedCategory) {
      return productos.filter((p) => (p.tags || []).includes(selectedCategory));
    }
    if (!selectedTags || selectedTags.length === 0) return productos;
    return productos.filter((p) => (p.tags || []).some((t: string) => selectedTags.includes(t)));
  }, [productos, selectedTags, selectedCategory]);

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="text-red-600 font-medium text-lg">{error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Intentar nuevamente
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Productos</h2>
          <p className="mt-1 text-sm text-gray-500">
            Descubre nuestra selección de productos
          </p>
        </div>
      </div>

      <FilterBar tags={allTags} selected={selectedTags} onChange={setSelectedTags} />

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
