import { ENDPOINTS } from "./endpoints";

export const apiClient = async (url, options = {}) => {
  const token = localStorage.getItem("access_token");
    console.log("options",url, options)
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (!res.ok) {
    throw new Error("API Error");
  }

  return res.json();
};