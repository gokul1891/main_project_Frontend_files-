import axios from "axios";

const API_URL = "https://main-project-backend-files.onrender.com/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return { headers: { Authorization: `Bearer ${token}` } };
};

// Get Doctor Profile
export const fetchDoctorProfile = () => axios.get(`${API_URL}/doctors/me`, getAuthHeaders());

// Get My Appointments
export const fetchMyAppointments = () => axios.get(`${API_URL}/appointments/doctor`, getAuthHeaders());

// Update Appointment Status (Approve/Reject)
export const updateAppointmentStatus = (id, status) => 
  axios.put(`${API_URL}/appointments/${id}/status`, { status }, getAuthHeaders());
