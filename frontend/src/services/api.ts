import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

api.interceptors.request.use((config) => {
  // Cria um interceptor para capturar o token e enviar no cabeçalho da requisição
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config; // Config é, convencionalmente, o objeto da requisição, com todas as suas configurações etc.
});

export default api;
