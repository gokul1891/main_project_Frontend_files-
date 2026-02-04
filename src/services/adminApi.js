import axios from "axios";

const API = axios.create({
  baseURL: "https://main-project-backend-files.onrender.com/api",
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const fetchDashboardStats = () =>
  API.get("/admin/stats");

// --- DOCTORS ---
export const fetchDoctors = () =>
  API.get("/doctors");

export const addDoctor = (data) =>
  API.post("/admin/create-doctor", data);

export const updateDoctor = (id, data) =>
  API.put(`/admin/doctor/${id}`, data);

export const deleteDoctor = (id) =>
  API.delete(`/admin/doctor/${id}`);

// --- STAFF ---
export const fetchStaff = () =>
  API.get("/staff");

export const addStaff = (data) =>
  API.post("/staff", data);

export const updateStaff = (id, data) =>
  API.put(`/staff/${id}`, data);

export const deleteStaff = (id) =>
  API.delete(`/staff/${id}`);

// --- OTHERS ---
export const fetchAppointments = () =>
  API.get("/appointments");

export const fetchPatients = () =>
  API.get("/admin/patients");

export const addPatient = (data) =>
  API.post("/admin/create-patient", data);

export const updatePatient = (id, data) =>
  API.put(`/admin/patient/${id}`, data);

export const deletePatient = (id) =>
  API.delete(`/admin/patient/${id}`);

// --- MESSAGES ---
export const fetchMessages = () => API.get("/contact");
export const deleteMessage = (id) => API.delete(`/contact/${id}`);

// --- BLOOD DONORS ---
export const fetchBloodDonors = () => API.get("/blood");
export const deleteBloodDonor = (id) => API.delete(`/blood/${id}`);
export const registerBloodDonor = (data) => axios.post("https://main-project-backend-files.onrender.com/api/blood/register", data);
