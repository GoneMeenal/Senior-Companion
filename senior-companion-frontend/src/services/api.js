// 2. services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const bookAppointment = async (data) => {
  try {
    const response = await api.post("/appointments", data);
    return response.data;
  } catch (error) {
    console.error("bookAppointment error:", error);
    throw error;
  }
};

export const askAI = async (message) => {
  try {
    const response = await api.post("/ai/ask", { message });
    return response.data;
  } catch (error) {
    console.error("askAI error:", error);
    throw error;
  }
};

export const getSchemes = async () => {
  try {
    const response = await api.get("/schemes");
    return response.data;
  } catch (error) {
    console.error("getSchemes error:", error);
    throw error;
  }
};

export const triggerSOS = async (data) => {
  try {
    const response = await api.post("/sos", data);
    return response.data;
  } catch (error) {
    console.error("triggerSOS error:", error);
    throw error;
  }
};

export default api;