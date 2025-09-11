
import ProductCard from "../components/Card";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Button } from '../components/ui/button';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/products';
import type { Product } from '../api/products';
import { useGlobal } from '../context/GlobalContext';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useGlobal();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Error al cargar productos');
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* Hero principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className={`grid ${!user ? 'lg:grid-cols-2' : 'lg:grid-cols-1'} gap-12 items-center`}>
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Pontos Globais que se Convertem em
                <span className="text-yellow-300"> Liberdade Financeira</span>
              </h1>
              <p className="text-xl text-purple-100 leading-relaxed">
                Na YunY, transformamos complexidade e barreiras em pontos que viram liberdade, 
                vantagens exclusivas e Bitcoin em segundos – rápido e fácil como fazer um Pix.
              </p>
            </div>

            {/* ...el resto del contenido izquierdo... */}

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <Zap className="h-8 w-8 text-yellow-300" />
                <div>
                  <h3 className="font-semibold">Instantâneo</h3>
                  <p className="text-sm text-purple-200">Pix → Pontos em segundos</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-yellow-300" />
                <div>
                  <h3 className="font-semibold">Seguro</h3>
                  <p className="text-sm text-purple-200">Sem custódia própria</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Globe className="h-8 w-8 text-yellow-300" />
                <div>
                  <h3 className="font-semibold">Global</h3>
                  <p className="text-sm text-purple-200">Use em qualquer lugar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual - Solo mostrar si no hay sesión iniciada */}
          {!user && (
            <div className="relative flex flex-col items-center justify-center h-full">
              <div className="bg-gradient-to-br from-yellow-200 via-yellow-100 to-white rounded-2xl p-8 border border-yellow-300 shadow-lg flex flex-col items-center gap-6">
                <div className="flex flex-col items-center">
                  <ArrowRight className="h-12 w-12 text-yellow-400 mb-2 animate-bounce" />
                  <h2 className="text-3xl font-bold text-yellow-500 mb-2 text-center">Bem-vindo à YunY!</h2>
                  <p className="text-lg text-yellow-700 text-center mb-4">Crie sua conta e comece a transformar seus pontos em liberdade financeira.</p>
                </div>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200 text-purple-900 hover:scale-105 shadow-lg font-bold px-8 py-4 rounded-xl text-xl transition-transform duration-200"
                  onClick={() => navigate('/register')}
                >
                  <span className="flex items-center gap-2">
                    <ArrowRight className="h-6 w-6 text-purple-900 animate-pulse" />
                    Criar conta grátis
                  </span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Listado de productos */}
      <section className="py-8">
        <h2 className="text-4xl font-bold mb-2 text-yellow-300" style={{ marginLeft: '10%', paddingBottom: '2%', paddingTop: '2%' }}>Oportunidades do dia
</h2>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          {loading ? (
            <div className="text-center py-12 text-lg text-gray-400 animate-pulse">Cargando productos...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500 font-semibold">{error}</div>
          ) : (
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={32}
              slidesPerView={Math.min(4, products.length) || 1}
              navigation
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: Math.min(1, products.length) || 1 },
                768: { slidesPerView: Math.min(2, products.length) || 1 },
                1024: { slidesPerView: Math.min(3, products.length) || 1 },
                1280: { slidesPerView: Math.min(4, products.length) || 1 },
              }}
              className="!pb-10 custom-swiper"
              loop={products.length > 3}
            >
              {products.map((p: Product) => (
                <SwiperSlide key={p.id} style={{ padding: '0 12px' }}>
                  <ProductCard
                    id={p.id}
                    image={p.image}
                    name={p.name}
                    description={p.description}
                    price={p.price}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </section>
    </>
  );
}
