import axios from "axios";

// Base URL of your backend
const BASE_URL = "http://51.20.10.53:8080";

// Create an axios instance with default headers
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach token from localStorage if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Helper to extract error message
const handleError = (error) => {
    console.log("error")
  if (error.response && error.response.data) {
    return Promise.reject(error.response.data);
  }
  return Promise.reject({ message: "Something went wrong" });
};

// GET
const callGetApi = async (endpoint) => {
  try {
    const response = await api.get(endpoint);
    return response;
  } catch (error) {
    return error;
  }
};

// POST
const callPostApi = async (endpoint, data) => {
  try {
    const response = await api.post(endpoint, data);
    return response;
  } catch (error) {
    return error;
  }
};

// PUT
const callPutApi = async (endpoint, data) => {
  try {
    const response = await api.put(endpoint, data);
    return response;
  } catch (error) {
    return error;
  }
};

// DELETE
const callDeleteApi = async (endpoint) => {
  try {
    const response = await api.delete(endpoint);
    return response;
  } catch (error) {
    return error;
  }
};

export { callGetApi, callPostApi, callPutApi, callDeleteApi };
