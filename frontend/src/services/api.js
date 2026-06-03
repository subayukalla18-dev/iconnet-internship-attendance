import axios from "axios";

// =========================
// BASE CONFIG
// =========================
const API = axios.create({
  baseURL: "/api", // 🔥 FIX: pakai proxy Vite
});

// =========================
// REQUEST INTERCEPTOR (AUTO TOKEN)
// =========================
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// =========================
// RESPONSE INTERCEPTOR (AUTO LOGOUT)
// =========================
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

// =========================
// AUTH
// =========================
export const login = (data) => API.post("/auth/login", data);

// =========================
// ATTENDANCE - USER
// =========================
export const checkIn = (formData) =>
  API.post("/attendance/checkin", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const checkOut = (formData) =>
  API.post("/attendance/checkout", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getToday = () => API.get("/attendance/today");
export const getHistory = () => API.get("/attendance/history");
export const getSummary = () => API.get("/attendance/summary");

export const getReport = (month, year) =>
  API.get(`/attendance/report?month=${month}&year=${year}`);

// =========================
// ATTENDANCE - ADMIN
// =========================
export const getStats = () => API.get("/attendance/stats");
export const getAllAttendance = () => API.get("/attendance/all");
export const getNotPresent = () => API.get("/attendance/not-present");
export const getWeeklyStats = () => API.get("/attendance/weekly-stats");

export default API;