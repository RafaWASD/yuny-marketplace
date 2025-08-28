import ProductCard from "../components/Card";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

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
      {/* <section className="min-h-[40vh] flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold mb-4">Bemvindo</h2>
        <p className="text-lg">Compre pontos em BRL e troque por produtos.</p>
      </section> */}
      <section className="py-8">
  <h2 className="text-4xl font-bold mb-2 text-yellow-300" style={{ marginLeft: '10%', paddingBottom: '2%', paddingTop: '2%' }}>Produtos</h2>
        {/* <p className="mb-6">Listado básico de produtos </p> */}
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
