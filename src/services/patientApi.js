import axios from "axios";

const API = axios.create({
  baseURL: "https://main-project-backend-files.onrender.com/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const fetchMyProfile = () => API.get("/patient/profile"); 
export const fetchMyAppointments = () => API.get("/appointments/my-appointments");
export const bookAppointment = (data) => API.post("/appointments", data);
export const fetchDoctors = () => API.get("/doctors");
