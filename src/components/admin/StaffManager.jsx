import { useState, useEffect } from "react";
import { fetchStaff, addStaff, updateStaff, deleteStaff } from "../../services/adminApi";
import { Plus, Search, MoreVertical, Edit, Trash2, Mail, Phone, Clock } from "lucide-react";

export default function StaffManager() {
  const [staff, setStaff] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    department: "",
    image: "",
    phone: "",
  });

  const loadStaff = async () => {
    try {
      const { data } = await fetchStaff();
      setStaff(data);
    } catch (err) {
      console.error("Failed to load staff", err);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      loadStaff();
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStaff) {
        await updateStaff(editingStaff._id, formData);
        alert("Staff updated successfully");
      } else {
        await addStaff(formData);
        alert("Staff added successfully");
      }
      setIsModalOpen(false);
      setEditingStaff(null);
      setFormData({ name: "", role: "", department: "", image: "", phone: "" });
      loadStaff();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  const handleEdit = (s) => {
    setEditingStaff(s);
    setFormData({
      name: s.name,
      role: s.role,
      department: s.department,
      image: s.image || "",
      phone: s.phone || "",
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this staff member?")) {
      try {
        await deleteStaff(id);
        loadStaff();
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
          <h1 className="text-2xl font-bold text-gray-800">Staff</h1>
          <p className="text-gray-500 text-sm">Home » Staff</p>
        </div>
        <div className="flex gap-4">
          <div className="flex gap-2">
             <button className="p-2 border rounded-lg hover:bg-gray-50"><Search size={18} className="text-gray-600"/></button>
          </div>
          <button
            onClick={() => {
              setEditingStaff(null);
              setFormData({ name: "", role: "", department: "", image: "", phone: "" });
              setIsModalOpen(true);
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            <span>New Staff</span>
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {staff.map((s) => (
          <div key={s._id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
            <div className="absolute top-4 right-4">
               <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={18} /></button>
            </div>
            
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 rounded-full bg-gray-100 mb-4 overflow-hidden border-2 border-white shadow-sm relative">
                <img 
                  src={s.image || "https://ui-avatars.com/api/?name=" + s.name} 
                  alt={s.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-800 text-center">{s.name}</h3>
              <p className="text-gray-500 text-sm">{s.role}</p>
            </div>

            <div className="flex justify-between border-t border-b border-gray-100 py-4 mb-4">
              <div className="text-center w-full">
                <p className="text-xs text-gray-500 uppercase font-medium">Department</p>
                <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded mt-1 inline-block">
                    {s.department}
                </span>
              </div>
            </div>

            <div className="space-y-3">
               <div className="flex items-center text-gray-600 text-sm">
                  <Mail size={16} className="mr-2 text-gray-400" />
                  <span className="truncate">{s.email || "staff@hospital.com"}</span>
               </div>
               <div className="flex items-center text-gray-600 text-sm">
                  <Phone size={16} className="mr-2 text-gray-400" />
                  <span>{s.phone || "No phone"}</span>
               </div>
            </div>

            <div className="mt-6 flex gap-2">
                <button 
                  onClick={() => handleEdit(s)}
                  className="flex-1 py-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(s._id)}
                  className="flex-1 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors"
                >
                  Delete
                </button>
            </div>
          </div>
        ))}
      </div>

      {staff.length === 0 && (
         <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
            <p className="text-gray-500">No staff members found. Click "New Staff" to add one.</p>
         </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              {editingStaff ? "Edit Staff" : "Add New Staff"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {editingStaff ? "Update Staff" : "Create Staff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
