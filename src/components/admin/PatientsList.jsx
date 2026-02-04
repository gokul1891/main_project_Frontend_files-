import { useEffect, useState } from "react";
import { fetchPatients, addPatient, updatePatient, deletePatient, fetchDoctors } from "../../services/adminApi";
import { Edit2, Trash2, X } from "lucide-react";

export default function PatientsList() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    patientType: "OP",
    phone: "",
    address: "",
    age: "",
    gender: "",
    bloodGroup: "",
    admissionDate: "",
    roomNumber: "",
    assignedDoctor: "",
  });

  const loadPatients = async () => {
    try {
      const { data } = await fetchPatients();
      setPatients(data);
    } catch (err) {
      console.error("Failed to load patients", err);
    }
  };

  const loadDoctors = async () => {
    try {
      const { data } = await fetchDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Failed to load doctors", err);
    }
  };

  useEffect(() => {
    loadPatients();
    loadDoctors();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setIsEditMode(false);
    setFormData({
      name: "",
      email: "",
      password: "",
      patientType: "OP",
      phone: "",
      address: "",
      age: "",
      gender: "",
      bloodGroup: "",
      admissionDate: "",
      roomNumber: "",
      assignedDoctor: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (patient) => {
    setIsEditMode(true);
    setCurrentId(patient._id);
    setFormData({
      name: patient.name,
      email: patient.email,
      password: "", 
      patientType: patient.patientType || "OP",
      phone: patient.phone || "",
      address: patient.address || "",
      age: patient.age || "",
      gender: patient.gender || "",
      bloodGroup: patient.bloodGroup || "",
      admissionDate: patient.admissionDate ? patient.admissionDate.split('T')[0] : "",
      roomNumber: patient.roomNumber || "",
      assignedDoctor: patient.assignedDoctor?._id || "",
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await deletePatient(id);
      alert("Patient deleted successfully");
      loadPatients();
    } catch (err) {
      console.error("Failed to delete patient", err);
      alert("Failed to delete patient");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await updatePatient(currentId, formData);
        alert("Patient updated successfully");
      } else {
        await addPatient(formData);
        alert("Patient added successfully");
      }
      setIsModalOpen(false);
      loadPatients();
    } catch (err) {
      console.error(err);
      alert("Operation failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Patients Directory</h2>
        <button
          onClick={openAddModal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <span>+ Add Patient</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Contact</th>
              <th className="p-4 border-b">Details</th>
              <th className="p-4 border-b">Type</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 border-b font-medium text-gray-800">
                    <div>{p.name}</div>
                    <div className="text-xs text-gray-500">{p.gender}, {p.age}</div>
                </td>
                <td className="p-4 border-b text-gray-600">
                    <div>{p.email}</div>
                    <div className="text-xs text-gray-500">{p.phone}</div>
                </td>
                <td className="p-4 border-b text-sm text-gray-600">
                    {p.patientType === "IP" ? (
                        <div>
                            <span className="block">Room: {p.roomNumber}</span>
                            <span className="block text-xs">Admitted: {p.admissionDate ? new Date(p.admissionDate).toLocaleDateString() : 'N/A'}</span>
                        </div>
                    ) : (
                        <span className="text-gray-400">-</span>
                    )}
                </td>
                <td className="p-4 border-b">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-medium ${
                    p.patientType === 'IP' 
                      ? 'bg-rose-100 text-rose-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {p.patientType || "OP"}
                  </span>
                </td>
                <td className="p-4 border-b">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => openEditModal(p)}
                      className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(p._id)}
                      className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {patients.length === 0 && (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-500">No patients found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
              <h3 className="text-xl font-bold text-gray-800">{isEditMode ? "Edit Patient" : "Add New Patient"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                    required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                    required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                    {isEditMode ? "New Password (optional)" : "Password"}
                    </label>
                    <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                    required={!isEditMode}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                    <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="2"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Type</label>
                <select
                  name="patientType"
                  value={formData.patientType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="OP">Out-Patient (OP)</option>
                  <option value="IP">In-Patient (IP)</option>
                </select>
              </div>

              {formData.patientType === "IP" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                        <input
                        type="text"
                        name="bloodGroup"
                        value={formData.bloodGroup}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Room Number</label>
                        <input
                        type="text"
                        name="roomNumber"
                        value={formData.roomNumber}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Admission Date</label>
                        <input
                        type="date"
                        name="admissionDate"
                        value={formData.admissionDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Doctor</label>
                        <select
                        name="assignedDoctor"
                        value={formData.assignedDoctor}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                        >
                            <option value="">Select Doctor</option>
                            {doctors.map((doc) => (
                                <option key={doc._id} value={doc._id}>
                                    {doc.name || "Unknown Doctor"} ({doc.department})
                                </option>
                            ))}
                        </select>
                    </div>
                  </div>
              )}
            
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 mt-2"
              >
                {isEditMode ? "Update Patient" : "Create Patient Account"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
