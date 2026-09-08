import axios from "axios";

const API = axios.create({
  baseURL: "https://patient-management-system-1cq0.onrender.com"
});

export default API;
