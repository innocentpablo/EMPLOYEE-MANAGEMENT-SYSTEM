import axios from "axios";
const API_URL = "/api/reports";
axios.defaults.withCredentials = true;

export const getMonthlyReportAPI = (month) => axios.get(`${API_URL}/monthly?month=${month}`);
