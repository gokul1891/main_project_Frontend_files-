import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  CalendarDays, 
  Droplet,
  UserCog, 
  Bell, 
  Settings, 
  LogOut,
  FileText,
  ShieldCheck,
  Mail
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ activeTab, setActiveTab, sidebarOpen = false, setSidebarOpen }) {
  const navigate = useNavigate();
  const menuGroups = [
    {
      title: "MAIN",
      items: [
        { id: "overview", label: "Dashboard", icon: LayoutDashboard },
      ]
    },
    {
      title: "HEALTH CARE",
      items: [
        { id: "patients", label: "Patients", icon: Users },
        { id: "doctors", label: "Doctors", icon: Stethoscope },
        { id: "appointments", label: "Appointments", icon: CalendarDays },
        { id: "blood-donors", label: "Blood Donors", icon: Droplet },
      ]
    },
    {
      title: "MANAGEMENT",
      items: [
        { id: "staff", label: "Staffs", icon: UserCog },
        // { id: "messages", label: "Messages", icon: Mail },
      ]
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className={`w-64 bg-[#1e1e2d] text-gray-400 flex flex-col h-screen fixed left-0 top-0 z-50 font-sans shadow-2xl overflow-y-auto custom-scrollbar transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 bg-[#1a1a27] border-b border-gray-800">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
          <ShieldCheck className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold text-white tracking-wide">
          ANBU <span className="text-blue-500">HOSPITAL</span>
        </h1>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-6 space-y-8">
        {menuGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="px-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-4">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                        : "hover:bg-[#2b2b40] hover:text-white"
                    }`}
                  >
                    <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-white" : "text-gray-400 group-hover:text-white"}`} />
                    <span className="font-medium text-sm">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-gray-800 bg-[#1a1a27]">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
}
