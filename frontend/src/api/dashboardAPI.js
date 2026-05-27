// import axios from "axios";

// const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// export const dashboardAPI = {
//   getStats: async () => {
//     const response = await axios.get(`${API_URL}/dashboard/stats`, {
//       withCredentials: true
//     });
//     return response.data;
//   },
  
//   getDepartments: async () => {
//     const response = await axios.get(`${API_URL}/dashboard/departments`, {
//       withCredentials: true
//     });
//     return response.data;
//   },
  
//   getEmployeesByDepartment: async (departmentId) => {
//     const response = await axios.get(`${API_URL}/dashboard/employees/department/${departmentId}`, {
//       withCredentials: true
//     });
//     return response.data;
//   },
  
//   getSalarySummary: async () => {
//     const response = await axios.get(`${API_URL}/dashboard/salary-summary`, {
//       withCredentials: true
//     });
//     return response.data;
//   }
// };