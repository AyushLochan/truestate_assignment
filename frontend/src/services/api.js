import axios from "axios";

// export const fetchSales = async (params) => {
//   const res = await axios.get("/api/sales", { params });
//   return res.data;
// };


const API_BASE =
  import.meta.env.VITE_API_URL ||
  "https://sales-backend-black.vercel.app";

export const fetchSales = async (params) => {
  const res = await axios.get(`${API_BASE}/api/sales`, { params });
  return res.data;
};