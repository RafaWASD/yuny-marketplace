// Simulación de una API para obtener productos
export type Product = {
  id: number;
  image: string;
  name: string;
  description: string;
  price: number;
};

export function fetchProducts(): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simula éxito o error aleatorio
      if (Math.random() < 0.85) {
        resolve([
          {
            id: 1,
            image: "https://dseclab.io/cdn/shop/files/FOTO-1_1_1800x.png?v=1742914727",
            name: "COLDKIT",
            description: "Software KRUX (Open Source): Com software instalado",
            price: 2500,
          },
          {
            id: 2,
            image: "https://dseclab.io/cdn/shop/files/FOTO-1_1800x.png?v=1742913488",
            name: "COLDKIT X",
            description: "Software KRUX (Open Source): Com software instalado.",
            price: 1800,
          },
          {
            id: 3,
            image: "https://dseclab.io/cdn/shop/files/JADE_2_1_1200x.png?v=1747253710",
            name: "JADE KIT",
            description: "JADEKIT DESCRIPTION.",
            price: 1800,
          },
          {
            id: 4,
            image: "/images/airfryer.jpg",
            name: "Air Fryer",
            description: "Cocina saludable con aire caliente.",
            price: 3500,
          },
          {
            id: 5,
            image: "/images/ipad.jpg",
            name: "iPad",
            description: "Tableta de Apple con pantalla Retina.",
            price: 3000,
          },
        ]);
      } else {
        reject(new Error("Não foi possível carregar os produtos. Tente novamente."));
      }
    }, 1200);
  });
}
