import axios from "axios";
const API_URL = "/api/departments";
axios.defaults.withCredentials = true;

export const getDepartmentsAPI = () => axios.get(API_URL);
export const createDepartmentAPI = (data) => axios.post(API_URL, data);
