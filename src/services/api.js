import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com", // Your backend URL
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default api;