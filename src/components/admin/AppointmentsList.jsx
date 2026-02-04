import { useEffect, useState } from "react";
import { fetchAppointments } from "../../services/adminApi";

export default function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments().then(res => setAppointments(res.data)).catch(console.error);
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-6">All Appointments</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
              <th className="p-4 border-b">Patient</th>
              <th className="p-4 border-b">Doctor</th>
              <th className="p-4 border-b">Date</th>
              <th className="p-4 border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a._id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 border-b font-medium text-gray-800">{a.patient?.name || "Unknown"}</td>
                <td className="p-4 border-b text-gray-600">{a.doctor?.user?.name || "Unknown"}</td>
                <td className="p-4 border-b text-gray-600">{new Date(a.date).toLocaleDateString()}</td>
                <td className="p-4 border-b">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    a.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    a.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
            {appointments.length === 0 && (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-500">No appointments found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
