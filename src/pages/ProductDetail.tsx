import { useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Product } from "../api/products";
import { fetchProducts } from "../api/products";
import { useGlobal } from "../context/GlobalContext";

export default function ProductDetail() {
  const { id } = useParams();
  const location = useLocation();
  const { addToCart } = useGlobal();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchProducts()
      .then((products) => {
        const found = products.find((p) => p.id === Number(id));
        if (found) setProduct(found);
        else setError('Producto no encontrado');
      })
      .catch((err) => setError(err.message || 'Error'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-8">Cargando...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (!product) return <div className="p-8">Producto no encontrado</div>;

  function handleAdd() {
    if (!product) return;
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      {/* DEBUG: muestra ruta y params para diagnosticar 404 */}
      <div className="mb-4 text-sm text-yellow-200">
        <div>DEBUG: path = {location.pathname}</div>
        <div>DEBUG: param id = {String(useParams().id)}</div>
      </div>
      <div className="grid md:grid-cols-2 gap-8 items-start bg-white rounded-xl p-6 shadow-md">
        <div className="flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg shadow-xl border border-purple-50"
            style={{ objectFit: 'contain', maxHeight: 420 }}
          />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-purple-700">{product.name}</h1>
          <p className="text-2xl text-yellow-400 font-extrabold mb-4">R$ {product.price}</p>
          <p className="text-purple-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="flex gap-3">
            <button className="px-5 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition">
              Comprar ahora
            </button>
            <button onClick={handleAdd} className="px-5 py-3 bg-yellow-400 text-purple-900 font-semibold rounded-lg shadow hover:brightness-95 transition">
              Agregar al carrito
            </button>
            {added && <span className="text-sm text-green-600 ml-2 self-center">Añadido</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
