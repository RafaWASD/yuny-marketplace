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
      if (Math.random() < 0.95) {
        resolve([
          {
            id: 1,
            image: "https://dseclab.io/cdn/shop/files/FOTO-1_1_1800x.png?v=1742914727",
            name: "COLDKIT",
            description: "Software KRUX (Open Source): Com software instalado",
            price: 192,
          },
          {
            id: 2,
            image: "https://dseclab.io/cdn/shop/files/FOTO-1_1800x.png?v=1742913488",
            name: "COLDKIT X",
            description: "Software KRUX (Open Source): Com software instalado.",
            price: 265,
          },
          {
            id: 3,
            image: "https://dseclab.io/cdn/shop/files/JADE_2_1_1200x.png?v=1747253710",
            name: "JADE KIT",
            description: "1 cold Wallet Jade\n1 paper seed 12 a 24 palavras\n2 SeedQR.",
            price: 186,
          },
          {
            id: 4,
            image: "/images/airfryer.jpg",
            name: "Air Fryer",
            description: "Cocina saludable con aire caliente.",
            price: 70,
          },
          {
            id: 5,
            image: "/images/ipad.jpg",
            name: "iPad",
            description: "Tableta de Apple con pantalla Retina.",
            price: 300,
          },
          {
            id: 6,
            image: "https://http2.mlstatic.com/D_NQ_NP_873756-MLU77022098674_062024-O.webp",
            name: "Magnesio Dimalato",
            description: "Magnesio Dimalato Foco 100% Puro Ellym Nutrition.",
            price: 59,
          },
          {
            id: 7,
            image: "https://http2.mlstatic.com/D_NQ_NP_810489-MLB89257130566_082025-O.webp",
            name: "Suplemento Nootropico",
            description: "Suplemento Nootropico Cafeina Taurina Foco.",
            price: 88,
          },
          {
            id: 8,
            image: "https://http2.mlstatic.com/D_NQ_NP_851548-MLA84050323692_052025-O.webp",
            name: "Suplemento Neuro+",
            description: "Energetico Estimulante Nootropico Ellym Nutrition.",
            price: 69,
          },
          {
            id: 9,
            image: "https://http2.mlstatic.com/D_NQ_NP_866823-MLU79087443503_092024-O.webp",
            name: "Melatonina Em Gotas",
            description: "Maracujá Ellym Nutrition Kit 3un 30ml.",
            price: 107,
          },
          {
            id: 10,
            image: "https://http2.mlstatic.com/D_NQ_NP_666770-MLA85575305004_062025-O.webp",
            name: "Kit Nootropico",
            description: "Memoria Foco Trabalho Treino Ellym Sem sabor.",
            price: 119,
          }
        ]);
      } else {
        reject(new Error("Não foi possível carregar os produtos. Tente novamente."));
      }
    }, 1200);
  });
}
