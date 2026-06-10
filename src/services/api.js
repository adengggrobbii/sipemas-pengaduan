import axios from "axios";

// Deteksi URL backend secara otomatis (Lokal vs Production)
const BACKEND_URL = import.meta.env.DEV 
  ? "/api" 
  : "https://sipemas-backend.onrender.com/api"; // <-- Ganti dengan URL backend Anda setelah dideploy di Render

const API = axios.create({ baseURL: BACKEND_URL });

// Auto-inject token dari localStorage ke setiap request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("sipemas_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── AUTH (USER) ──────────────────────────────────────────────
export const registerUser  = (data) => API.post("/auth/register", data);
export const loginUser     = (data) => API.post("/auth/login", data);

// ── AUTH (ADMIN) ─────────────────────────────────────────────
export const loginAdmin    = (data) => API.post("/admin/login", data);

// ── COMPLAINTS ───────────────────────────────────────────────
export const getComplaints    = (params) => API.get("/complaints", { params });
export const getComplaintById = (ticketId) => API.get(`/complaints/${ticketId}`);
export const createComplaint  = (data) => API.post("/complaints", data);
export const updateComplaint  = (ticketId, data) => API.patch(`/complaints/${ticketId}`, data);
export const deleteComplaint  = (ticketId) => API.delete(`/complaints/${ticketId}`);

// ── NEWS ─────────────────────────────────────────────────────
export const getNews    = (params) => API.get("/news", { params });
export const createNews = (data)   => API.post("/news", data);
export const updateNews = (id, data) => API.patch(`/news/${id}`, data);
export const deleteNews = (id)     => API.delete(`/news/${id}`);

export default API;
