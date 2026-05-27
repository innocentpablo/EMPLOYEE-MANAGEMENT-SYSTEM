import axios from "axios";
const API_URL = "/api/employees";
axios.defaults.withCredentials = true;

export const getEmployeesAPI = () => axios.get(API_URL);
export const createEmployeeAPI = (data) => axios.post(API_URL, data);
