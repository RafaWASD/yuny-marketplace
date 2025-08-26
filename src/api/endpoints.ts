import { api } from "./client";

export type Product = { id: string; name: string; pointsCost: number; };
export type BuyPointsPayload = { currency: "BRL"; amount: number; };
export type BuyPointsResponse = { pointsAdded: number; balance: number; };

export const Endpoints = {
  // Productos disponibles para canje
  listProducts: async () => {
    const { data } = await api.get<Product[]>("/products");
    return data;
  },

  // Comprar puntos en BRL
  buyPoints: async (payload: BuyPointsPayload) => {
    const { data } = await api.post<BuyPointsResponse>("/points/buy", payload);
    return data;
  },

  // Canjear producto usando puntos
  redeemProduct: async (productId: string) => {
    const { data } = await api.post<{ success: boolean; balance: number }>(
      `/redeem/${productId}`
    );
    return data;
  },

  // Consultar balance
  getBalance: async () => {
    const { data } = await api.get<{ balance: number }>("/points/balance");
    return data;
  },
};
