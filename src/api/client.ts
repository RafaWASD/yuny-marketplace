import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

// Si después manejamos auth/tokens:
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token"); // placeholder
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Manejo básico de errores
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Podés centralizar toasts/logs acá
    return Promise.reject(err);
  }
);
