
import ProductCard from "../components/Card";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Button } from '../components/ui/button';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';

export default function Home() {
  const products = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/2575835/pexels-photo-2575835.jpeg?auto=compress&cs=tinysrgb&w=600",
      name: "Café Premium",
      description: "Un café de especialidad tostado de manera artesanal.",
      price: 2500,
    },
    {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
    {
      id: 3,
      image: "/images/airfryer.jpg",
      name: "Air Fryer",
      description: "Cocina saludable con aire caliente.",
      price: 3500,
    },
    {
      id: 4,
      image: "/images/ipad.jpg",
      name: "iPad",
      description: "Tableta de Apple con pantalla Retina.",
      price: 3000,
    },
    {
      id: 1,
      image: "https://images.pexels.com/photos/2575835/pexels-photo-2575835.jpeg?auto=compress&cs=tinysrgb&w=600",
      name: "Café Premium",
      description: "Un café de especialidad tostado de manera artesanal.",
      price: 2500,
    },
    {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
    {
      id: 3,
      image: "/images/airfryer.jpg",
      name: "Air Fryer",
      description: "Cocina saludable con aire caliente.",
      price: 3500,
    },
    {
      id: 4,
      image: "/images/ipad.jpg",
      name: "iPad",
      description: "Tableta de Apple con pantalla Retina.",
      price: 3000,
    },
  ];

  return (
    <>
      {/* Hero principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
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

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 font-semibold">
                Começar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-700">
                Saiba Mais
              </Button>
            </div>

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

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4">Simulador de Conversão</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <label className="block text-sm font-medium mb-2">Valor em Reais</label>
                    <input 
                      type="number" 
                      placeholder="R$ 1.000,00"
                      className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 rounded-lg p-4 text-center">
                      <h4 className="font-semibold text-yellow-300">USDY</h4>
                      <p className="text-2xl font-bold">~$194</p>
                      <p className="text-xs text-purple-200">Pareado ao USDT</p>
                    </div>
                    <div className="bg-white/20 rounded-lg p-4 text-center">
                      <h4 className="font-semibold text-yellow-300">BYTC</h4>
                      <p className="text-2xl font-bold">~0.002₿</p>
                      <p className="text-xs text-purple-200">Pareado ao Bitcoin</p>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-yellow-400 text-purple-900 hover:bg-yellow-300 font-semibold">
                  Converter Agora
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Listado de productos */}
      <section className="py-8">
        <h2 className="text-4xl font-bold mb-2 text-yellow-300" style={{ marginLeft: '10%', paddingBottom: '2%', paddingTop: '2%' }}>Produtos</h2>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={32}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-10 custom-swiper"
            loop={true}
          >
            {products.map((p) => (
              <SwiperSlide key={p.id} style={{ padding: '0 12px' }}>
                <ProductCard
                  image={p.image}
                  name={p.name}
                  description={p.description}
                  price={p.price}
                  onAddToCart={() => alert(`Agregado ${p.name} al carrito!`)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}
