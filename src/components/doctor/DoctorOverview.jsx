import { useState, useEffect } from "react";
import { Users, Calendar, Activity, Clock } from "lucide-react";
import { fetchMyAppointments } from "../../services/doctorApi";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function DoctorOverview() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const loadStats = async () => {
    try {
      const { data } = await fetchMyAppointments();
      const appointments = data.appointments || [];
      setStats({
        total: appointments.length,
        pending: appointments.filter(a => a.status === 'pending').length,
        approved: appointments.filter(a => a.status === 'approved').length,
        rejected: appointments.filter(a => a.status === 'rejected').length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      loadStats();
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const chartData = {
    labels: ["Pending", "Approved", "Rejected"],
    datasets: [
      {
        label: "Appointments",
        data: [stats.pending, stats.approved, stats.rejected],
        backgroundColor: ["#FBBF24", "#34D399", "#F87171"],
        borderColor: ["#F59E0B", "#10B981", "#EF4444"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Appointments</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats.total}</h3>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Calendar size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">Pending Requests</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats.pending}</h3>
          </div>
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <Clock size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">Approved</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats.approved}</h3>
          </div>
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <Activity size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">My Patients</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">--</h3>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <Users size={24} />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Appointment Status</h3>
          <div className="h-64 flex justify-center">
            <Doughnut data={chartData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
             <Activity className="text-gray-400" size={32}/>
          </div>
          <h3 className="text-lg font-bold text-gray-800">Weekly Activity</h3>
          <p className="text-gray-500 mt-2">Chart data coming soon...</p>
        </div>
      </div>
    </div>
  );
}
