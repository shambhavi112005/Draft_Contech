import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Login
export const loginUser = (data) => API.post("/auth/login", data);

// Signup
export const signupUser = (data) => API.post("/auth/signup", data);

// Logout
export const logoutUser = () => API.post("/auth/logout");

// Get logged-in user (optional)
export const getCurrentUser = () => API.get("/auth/me");

export default API;