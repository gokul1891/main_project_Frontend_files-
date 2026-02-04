import { useState, useEffect } from "react";
import { fetchDoctors, addDoctor, updateDoctor, deleteDoctor } from "../../services/adminApi";
import { Plus, Search, MoreVertical, Edit, Trash2, Mail, Phone, Clock } from "lucide-react";

export default function DoctorsManager() {
  const [doctors, setDoctors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    experience: "",
    image: "",
    appointmentsCount: "",
    phone: "",
  });

  const loadDoctors = async () => {
    try {
      const { data } = await fetchDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Failed to load doctors", err);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      loadDoctors();
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDoctor) {
        await updateDoctor(editingDoctor._id, formData);
        alert("Doctor updated successfully");
      } else {
        await addDoctor(formData);
        alert("Doctor added successfully");
      }
      setIsModalOpen(false);
      setEditingDoctor(null);
      setFormData({ name: "", email: "", password: "", department: "", experience: "", image: "", appointmentsCount: "", phone: "" });
      loadDoctors();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  const handleEdit = (doc) => {
    setEditingDoctor(doc);
    setFormData({
      name: doc.name,
      email: doc.email,
      password: "", 
      department: doc.department || doc.specialization,
      experience: doc.experience,
      image: doc.user?.image || doc.image || "",
      appointmentsCount: doc.appointmentsCount ?? "",
      phone: doc.phone || "",
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this doctor? This will remove their login access.")) {
      try {
        await deleteDoctor(id);
        loadDoctors();
      } catch (err) {
        console.error(err);
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Doctors</h1>
          <p className="text-gray-500 text-sm">Home » Doctors</p>
        </div>
        <div className="flex gap-4">
          <div className="flex gap-2">
             <button className="p-2 border rounded-lg hover:bg-gray-50"><Search size={18} className="text-gray-600"/></button>
          </div>
          <button
            onClick={() => {
              setEditingDoctor(null);
              setFormData({ name: "", email: "", password: "", department: "", experience: "", image: "" });
              setIsModalOpen(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            <span>New Doctor</span>
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {doctors.map((doc) => (
          <div key={doc._id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
            <div className="absolute top-4 right-4">
               <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={18} /></button>
            </div>
            
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 rounded-full bg-gray-100 mb-4 overflow-hidden border-2 border-white shadow-sm relative">
                <img 
                  src={doc.user?.image || doc.image || "https://ui-avatars.com/api/?name=" + doc.name} 
                  alt={doc.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <h3 className="text-lg font-bold text-gray-800 text-center">{doc.name}</h3>
              <p className="text-gray-500 text-sm">{doc.department || doc.specialization}</p>
            </div>

            <div className="flex justify-between border-t border-b border-gray-100 py-4 mb-4">
              <div className="text-center w-1/2 border-r border-gray-100">
                <p className="text-xs text-gray-500 uppercase font-medium">Experience</p>
                <p className="font-semibold text-gray-800">{doc.experience} Years</p>
              </div>
              <div className="text-center w-1/2">
                <p className="text-xs text-gray-500 uppercase font-medium">Appointments</p>
                <p className="font-semibold text-gray-800">{doc.totalAppointments ?? doc.appointmentsCount ?? 0}</p>
              </div>
            </div>

            <div className="space-y-3">
               <div className="flex items-center text-gray-600 text-sm">
                  <Mail size={16} className="mr-2 text-gray-400" />
                  <span className="truncate">{doc.email}</span>
               </div>
               <div className="flex items-center text-gray-600 text-sm">
                  <Phone size={16} className="mr-2 text-gray-400" />
                  <span className="truncate">{doc.phone || "N/A"}</span>
               </div>
            </div>

            <div className="mt-6 flex gap-2">
                <button 
                  onClick={() => handleEdit(doc)}
                  className="flex-1 py-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(doc._id)}
                  className="flex-1 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors"
                >
                  Delete
                </button>
            </div>
          </div>
        ))}
      </div>

      {doctors.length === 0 && (
         <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
            <p className="text-gray-500">No doctors found. Click "New Doctor" to add one.</p>
         </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              {editingDoctor ? "Edit Doctor" : "Add New Doctor"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password {editingDoctor && <span className="text-xs text-gray-500">(Leave blank to keep current)</span>}
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required={!editingDoctor}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Experience (Years)</label>
                    <input
                    type="number"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Appointments (Admin)</label>
                    <input
                    type="number"
                    name="appointmentsCount"
                    value={formData.appointmentsCount}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image URL</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="9698125979"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingDoctor ? "Update Doctor" : "Create Doctor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
