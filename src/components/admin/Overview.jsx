import { useEffect, useState } from "react";
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import { 
  fetchDoctors, 
  fetchStaff, 
  fetchAppointments, 
  fetchPatients 
} from "../../services/adminApi";
import { 
  Users, 
  Calendar, 
  Stethoscope, 
  CreditCard,
  ArrowUp,
  ArrowDown,
  MoreHorizontal
} from "lucide-react";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export default function Overview() {
  const [stats, setStats] = useState({
    doctors: [],
    staff: [],
    patients: [],
    appointments: []
  });

  const loadData = async () => {
    try {
      const [docRes, staffRes, apptRes, patRes] = await Promise.all([
        fetchDoctors(),
        fetchStaff(),
        fetchAppointments(),
        fetchPatients(),
      ]);

      setStats({
        doctors: docRes.data,
        staff: staffRes.data,
        appointments: apptRes.data,
        patients: patRes.data
      });
    } catch (err) {
      console.error("Dashboard load failed", err);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      loadData();
    }, 0);
    return () => clearTimeout(id);
  }, []);

  // --- CHART DATA CONFIGURATION ---

  // 1. Patient Statistics (Bar Chart)
  const patientStatsData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'New Patients',
        data: [12, 19, 3, 5, 2, 3, 10], // Mock data for demo
        backgroundColor: '#3b82f6',
        borderRadius: 4,
      },
      {
        label: 'Old Patients',
        data: [8, 12, 6, 8, 4, 6, 8], // Mock data
        backgroundColor: '#93c5fd',
        borderRadius: 4,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top', align: 'end', labels: { usePointStyle: true, boxWidth: 8 } },
    },
    scales: {
      y: { beginAtZero: true, grid: { borderDash: [2, 4] } },
      x: { grid: { display: false } }
    }
  };

  // 2. Top Departments (Doughnut)
  // Calculate department distribution from doctors
  const deptCounts = stats.doctors.reduce((acc, doc) => {
    const dept = doc.department || doc.specialization || "General";
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const deptData = {
    labels: Object.keys(deptCounts).length ? Object.keys(deptCounts) : ['Cardiology', 'Neurology', 'Urology'],
    datasets: [
      {
        data: Object.keys(deptCounts).length ? Object.values(deptCounts) : [35, 25, 40],
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions = {
    cutout: '70%',
    plugins: {
      legend: { position: 'right', labels: { usePointStyle: true, boxWidth: 8 } }
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. WELCOME SECTION */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome, Admin</h2>
          <p className="text-gray-500 text-sm mt-1">Here's what's happening in your hospital today.</p>
        </div>
      </div>

      {/* 2. STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="All Patients" 
          value={stats.patients.length} 
          icon={Users} 
          color="text-blue-600" 
          bg="bg-blue-50"
          trend="+15%"
          trendUp={true}
        />
        <StatCard 
          title="Appointments" 
          value={stats.appointments.length} 
          icon={Calendar} 
          color="text-orange-600" 
          bg="bg-orange-50"
          trend="-5%"
          trendUp={false}
        />
        <StatCard 
          title="Total Doctors" 
          value={stats.doctors.length} 
          icon={Stethoscope} 
          color="text-purple-600" 
          bg="bg-purple-50"
          trend="+8%"
          trendUp={true}
        />
        <StatCard 
          title="Transactions" 
          value="$56,523" 
          icon={CreditCard} 
          color="text-emerald-600" 
          bg="bg-emerald-50"
          trend="+12%"
          trendUp={true}
        />
      </div>

      {/* 3. CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointment Requests List */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">Appointment Request</h3>
            <button className="text-xs text-blue-600 font-semibold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
             {stats.appointments.slice(0, 4).map((apt, idx) => (
               <div key={idx} className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                     {apt.patient?.name?.charAt(0) || "U"}
                   </div>
                   <div>
                     <p className="text-sm font-semibold text-gray-800">{apt.patient?.name || "Unknown"}</p>
                     <p className="text-xs text-gray-500">{new Date(apt.date).toLocaleDateString()}</p>
                   </div>
                 </div>
                 <span className={`text-xs px-2 py-1 rounded font-medium ${
                   idx % 2 === 0 ? 'text-green-600 bg-green-50' : 'text-blue-600 bg-blue-50'
                 }`}>
                   {apt.status}
                 </span>
               </div>
             ))}
             {stats.appointments.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No requests</p>}
          </div>
        </div>

        {/* Patients Statistics Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800">Patients Statistics</h3>
            <select className="text-xs border-none bg-gray-50 rounded px-2 py-1 text-gray-600 outline-none">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <Bar data={patientStatsData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* 4. DOCTORS & DEPARTMENTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Departments */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <h3 className="font-bold text-gray-800 mb-6">Top Departments</h3>
           <div className="relative h-48 flex justify-center">
             <Doughnut data={deptData} options={doughnutOptions} />
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-2xl font-bold text-gray-800">{stats.doctors.length}</span>
               <span className="text-xs text-gray-500">Doctors</span>
             </div>
           </div>
        </div>

        {/* Doctors List */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">Doctors</h3>
            <button className="text-xs text-blue-600 font-semibold hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.doctors.slice(0, 6).map((doc) => (
              <div key={doc._id} className="flex items-center gap-4 p-3 rounded-lg border border-gray-50 hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  Dr
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-800">{doc.name}</h4>
                  <p className="text-xs text-blue-500">{doc.department || doc.specialization}</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. LATEST APPOINTMENTS TABLE */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-800">Latest Appointments</h3>
          <button className="text-xs text-blue-600 font-semibold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
              <tr>
                <th className="p-4 rounded-l-lg">Patient Name</th>
                <th className="p-4">Assigned Doctor</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 rounded-r-lg text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {stats.appointments.slice(0, 5).map((apt) => (
                <tr key={apt._id} className="hover:bg-gray-50">
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">
                      {apt.patient?.name?.charAt(0) || "P"}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{apt.patient?.name || "Unknown"}</span>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{apt.doctor?.user?.name || "Dr. Unknown"}</td>
                  <td className="p-4 text-sm text-gray-500">{new Date(apt.date).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      apt.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-gray-400 hover:text-blue-600">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const StatCard = (props) => {
  const { title, value, icon, color, bg, trend, trendUp } = props;
  const IconComp = icon;
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-32 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start z-10">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg ${bg} ${color}`}>
          <IconComp className="w-5 h-5" />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-auto z-10">
        <span className={`text-xs font-bold flex items-center ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
          {trendUp ? <ArrowUp className="w-3 h-3 mr-0.5" /> : <ArrowDown className="w-3 h-3 mr-0.5" />}
          {trend}
        </span>
        <span className="text-xs text-gray-400">vs last month</span>
      </div>
      <div className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full ${bg} opacity-50 group-hover:scale-110 transition-transform duration-500`}></div>
    </div>
  );
};
