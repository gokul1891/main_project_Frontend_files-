import { LayoutDashboard, Calendar, FileText, User } from "lucide-react";

export default function PatientSidebar({ activeTab, setActiveTab, sidebarOpen = false }) {
  const menuItems = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard size={20} /> },
    { id: "appointments", label: "My Appointments", icon: <Calendar size={20} /> },
    { id: "book", label: "Book Appointment", icon: <FileText size={20} /> },
  ];

  return (
    <div className={`w-64 bg-slate-900 text-white flex flex-col min-h-screen fixed left-0 top-0 z-50 transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Anbu Hospital
        </h1>
        <p className="text-xs text-slate-400 mt-1">Patient Portal</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-2">Need Help?</p>
          <p className="text-sm font-semibold text-white">9698125979</p>
          <p className="text-xs text-slate-500">24/7 Support Line</p>
        </div>
      </div>
    </div>
  );
}
