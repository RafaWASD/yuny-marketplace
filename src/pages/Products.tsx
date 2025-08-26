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
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
        {
      id: 2,
      image: "https://picsum.photos/300/201",
      name: "Té Verde",
      description: "Infusión natural llena de antioxidantes.",
      price: 1800,
    },
  ];

  return (
    <section>
      <h2>Productos</h2>
      <p>Listado básico de productos del MVP.</p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {productos.map((p) => (
          <ProductCard
            key={p.id}
            image={p.image}
            name={p.name}
            description={p.description}
            price={p.price}
            onAddToCart={() => alert(`Agregado ${p.name} al carrito!`)}
          />
        ))}
      </div>
    </section>
  );
}
