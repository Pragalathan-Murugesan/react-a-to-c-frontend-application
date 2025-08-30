import axios from "axios";
import apiEndpoints from "../api/ApiEndpoints"

const apiClient = axios.create({
  baseURL: apiEndpoints.BASE_URL,
  timeout: 45000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
