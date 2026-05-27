import axios from "axios";

// Points to the proxy endpoint path directly
const API_URL = "/api/auth";

axios.defaults.withCredentials = true;

export const loginAPI = (data) => {
  return axios.post(`${API_URL}/login`, data);
};

export const logoutAPI = () => axios.post(`${API_URL}/logout`);
