import axios from "axios";
const API_URL = "/api/salaries";
axios.defaults.withCredentials = true;

export const getSalariesAPI = () => axios.get(API_URL);
export const createSalaryAPI = (data) => axios.post(API_URL, data);
export const updateSalaryAPI = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteSalaryAPI = (id) => axios.delete(`${API_URL}/${id}`);
