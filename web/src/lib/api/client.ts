import axios from "axios";
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});
apiClient.interceptors.response.use(r => r, async error => {
  if (error.response?.status === 401 && typeof window !== "undefined") window.location.href = "/login";
  return Promise.reject(error);
});
export const aiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_AI_URL || "http://localhost:8001",
  headers: { "Content-Type": "application/json" },
});
