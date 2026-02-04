import { Bell, Search, User, LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PatientTopBar({ onMenuClick }) {
  const navigate = useNavigate();
  const userRole = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="bg-white h-16 border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 shadow-sm">
      {/* Search Bar */}
      <div className="flex items-center gap-3 w-full">
        <button className="md:hidden p-2 rounded-lg hover:bg-gray-100" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} className="text-gray-700" />
        </button>
        <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 w-full md:w-96 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search for doctors, departments..."
            className="bg-transparent border-none outline-none text-sm w-full text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-400 hover:text-blue-600 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
        </button>

        <div className="h-8 w-px bg-gray-200"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-gray-800">My Profile</p>
            <p className="text-xs text-gray-500 capitalize">{userRole || "Patient"}</p>
          </div>
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 border-2 border-white shadow-sm">
            <User size={20} />
          </div>
          
          <button 
            onClick={handleLogout}
            className="ml-2 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
