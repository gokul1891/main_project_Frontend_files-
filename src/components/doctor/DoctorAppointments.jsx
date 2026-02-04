import { useState, useEffect } from "react";
import { Check, X, Clock, Calendar, User, FileText, AlertCircle, Mail, Phone, Eye } from "lucide-react";
import { fetchMyAppointments, updateAppointmentStatus } from "../../services/doctorApi";

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedAppt, setSelectedAppt] = useState(null);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const { data } = await fetchMyAppointments();
      setAppointments(data.appointments || []);
    } catch (err) {
      console.error("Failed to load appointments", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status);
      loadAppointments(); // Refresh list
      if (selectedAppt && selectedAppt._id === id) {
        setSelectedAppt(null); // Close modal if open
      }
    } catch (err) {
      console.error(`Failed to ${status} appointment`, err);
      alert("Action failed. Please try again.");
    }
  };

  const filteredAppointments = appointments.filter((appt) => 
    activeTab === "all" ? true : appt.status === activeTab
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-700 border-green-200";
      case "rejected": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading appointments...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>
          <p className="text-gray-500 text-sm mt-1">Manage patient bookings and schedules</p>
        </div>
        
        {/* Tabs */}
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200">
          {["pending", "approved", "rejected", "all"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                activeTab === tab 
                  ? "bg-blue-600 text-white shadow-sm" 
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Appointment Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((appt) => (
            <div 
              key={appt._id} 
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 relative group"
            >
              {/* Status Badge */}
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(appt.status)}`}>
                {appt.status}
              </div>

              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0 border border-blue-100 overflow-hidden">
                   {appt.patient?.image ? (
                     <img src={appt.patient.image} alt={appt.patient.name} className="w-full h-full object-cover" />
                   ) : (
                     <User size={28} />
                   )}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{appt.patient?.name || "Unknown Patient"}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-blue-500"/>
                      <span>{appt.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-orange-500"/>
                      <span>{appt.time}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mb-4">
                    <p className="text-sm text-gray-700 line-clamp-2">
                      <span className="font-semibold text-gray-900 block mb-1">Reason for Visit:</span>
                      {appt.problem}
                    </p>
                  </div>

                  <div className="flex gap-3 mt-2">
                      <button 
                        onClick={() => setSelectedAppt(appt)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        <Eye size={16} /> Details
                      </button>

                      {appt.status === "pending" && (
                        <>
                          <button 
                            onClick={() => handleStatusUpdate(appt._id, "approved")}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                          >
                            <Check size={16} />
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(appt._id, "rejected")}
                            className="flex-1 bg-white border border-red-200 text-red-600 hover:bg-red-50 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-400">
              <Calendar size={32} />
            </div>
            <p className="text-gray-500 font-medium">No {activeTab === 'all' ? '' : activeTab} appointments found.</p>
          </div>
        )}
      </div>

      {/* Patient Details Modal */}
      {selectedAppt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">Appointment Details</h3>
              <button onClick={() => setSelectedAppt(null)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold">
                    {selectedAppt.patient?.name?.charAt(0) || "P"}
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedAppt.patient?.name}</h2>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                      <Mail size={14} />
                      {selectedAppt.patient?.email}
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                 <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Date</p>
                    <p className="font-medium text-gray-800 flex items-center gap-2">
                       <Calendar size={16} className="text-blue-500"/> {selectedAppt.date}
                    </p>
                 </div>
                 <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Time</p>
                    <p className="font-medium text-gray-800 flex items-center gap-2">
                       <Clock size={16} className="text-orange-500"/> {selectedAppt.time}
                    </p>
                 </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Problem Description</h4>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-gray-700 text-sm leading-relaxed">
                  {selectedAppt.problem}
                </div>
              </div>

              {selectedAppt.status === "pending" && (
                <div className="flex gap-3 pt-4 border-t border-gray-100">
                   <button 
                      onClick={() => handleStatusUpdate(selectedAppt._id, "approved")}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-colors"
                   >
                      Approve Appointment
                   </button>
                   <button 
                      onClick={() => handleStatusUpdate(selectedAppt._id, "rejected")}
                      className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-lg font-medium transition-colors"
                   >
                      Reject Request
                   </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
