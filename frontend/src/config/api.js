export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

export const SHORT_URL_BASE = (
  import.meta.env.VITE_SHORT_URL_BASE || API_BASE_URL
).replace(/\/+$/, "");