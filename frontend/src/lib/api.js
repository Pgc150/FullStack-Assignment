import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api/user/",
  withCredentials: true,
});

export default api;
