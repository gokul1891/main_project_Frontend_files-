export default function MyAppointments({ appointments }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">My Appointments</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium text-sm">
            <tr>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Doctor</th>
              <th className="px-6 py-4">Problem</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {appointments.length === 0 ? (
                <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                        No appointments found.
                    </td>
                </tr>
            ) : (
                appointments.map((appt) => (
                <tr key={appt._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-800">
                    <div className="font-medium">{new Date(appt.date).toLocaleDateString()}</div>
                    <div className="text-gray-500 text-xs">{appt.time}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                    {appt.doctor?.user?.name || "Unknown Doctor"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                    {appt.problem}
                    </td>
                    <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        appt.status === 'approved' ? 'bg-green-100 text-green-700' :
                        appt.status === 'rejected' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                    }`}>
                        {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                    </span>
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}