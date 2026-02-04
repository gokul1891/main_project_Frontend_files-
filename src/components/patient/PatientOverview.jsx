import { Calendar, CheckCircle, Clock, User, Phone, MapPin, Activity, Bed, Stethoscope } from "lucide-react";

export default function PatientOverview({ appointments, profile }) {
  const total = appointments.length;
  const approved = appointments.filter(a => a.status === "approved").length;
  const pending = appointments.filter(a => a.status === "pending").length;

  return (
    <div className="space-y-6">
      {/* Patient Details Card */}
      {profile && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <User className="text-blue-600" size={24} />
                My Profile ({profile.patientType || "OP"})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-semibold text-gray-800">{profile.name}</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-semibold text-gray-800 flex items-center gap-2">
                        <Phone size={16} className="text-gray-400" /> {profile.phone || "N/A"}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Age / Gender</p>
                    <p className="font-semibold text-gray-800">{profile.age || "N/A"} / {profile.gender || "N/A"}</p>
                </div>
                <div className="md:col-span-2">
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="font-semibold text-gray-800 flex items-center gap-2">
                        <MapPin size={16} className="text-gray-400" /> {profile.address || "N/A"}
                    </p>
                </div>
                {profile.patientType === "IP" && (
                    <>
                        <div>
                            <p className="text-sm text-gray-500">Blood Group</p>
                            <p className="font-semibold text-gray-800 flex items-center gap-2">
                                <Activity size={16} className="text-red-500" /> {profile.bloodGroup || "N/A"}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Admission Date</p>
                            <p className="font-semibold text-gray-800">
                                {profile.admissionDate ? new Date(profile.admissionDate).toLocaleDateString() : "N/A"}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Room Number</p>
                            <p className="font-semibold text-gray-800 flex items-center gap-2">
                                <Bed size={16} className="text-blue-500" /> {profile.roomNumber || "N/A"}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Assigned Doctor</p>
                            <p className="font-semibold text-gray-800 flex items-center gap-2">
                                <Stethoscope size={16} className="text-green-600" /> 
                                {profile.assignedDoctor?.user?.name || "Not Assigned"}
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
      )}

      <h2 className="text-2xl font-bold text-gray-800">Appointment Overview</h2>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Appointments</p>
            <h3 className="text-2xl font-bold text-gray-800">{total}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Approved</p>
            <h3 className="text-2xl font-bold text-gray-800">{approved}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending</p>
            <h3 className="text-2xl font-bold text-gray-800">{pending}</h3>
          </div>
        </div>
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Appointments</h3>
        {appointments.length === 0 ? (
            <p className="text-gray-500">No appointments yet.</p>
        ) : (
            <div className="space-y-3">
                {appointments.slice(0, 5).map((appt, i) => (
                    <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0">
                        <div>
                            <p className="font-semibold text-gray-800">{new Date(appt.date).toLocaleDateString()}</p>
                            <p className="text-sm text-gray-500">{appt.doctor?.user?.name || "Doctor"} - {appt.problem}</p>
                        </div>
                        <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                            appt.status === 'approved' ? 'bg-green-100 text-green-700' :
                            appt.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                        }`}>
                            {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                        </span>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}