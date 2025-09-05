import ProductCard from "../components/Card";

export default function Products() {
  const productos = [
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
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 4,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 5,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 6,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 7,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 8,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 9,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
    {
      id: 10,
      image: "https://http2.mlstatic.com/D_NQ_NP_873756-MLU77022098674_062024-O.webp",
      name: "Magnesio Dimalato",
      description: "Magnesio Dimalato Foco 100% Puro Ellym Nutrition 60 Capsulas 300mg por Dose.",
      price: 59,
    }
  ];

  return (
    <section>
      <h2>Productos</h2>
      <p>Listado básico de productos del MVP.</p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {productos.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            image={p.image}
            name={p.name}
            description={p.description}
            price={p.price}
          />
        ))}
      </div>
    </section>
  );
}
