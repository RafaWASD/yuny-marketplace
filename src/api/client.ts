import axios from "axios";

function getBaseURL(): string {
  // Prefer process.env for Node/Jest environment
  try {
    const env = (globalThis as any).process?.env;
    if (env && env.VITE_API_BASE_URL) return env.VITE_API_BASE_URL;
  } catch (e) {
    // ignore
  }

  // Fallback to globalThis if some env injector sets it (safe for browser)
  try {
    const g = globalThis as any;
    if (g && g.VITE_API_BASE_URL) return g.VITE_API_BASE_URL;
  } catch (e) {
    // ignore
  }

  // Default empty string if nothing configured
  return '';
}

export const api = axios.create({
  baseURL: getBaseURL(),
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
