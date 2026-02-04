import { Bell, Search, User, Settings, Menu } from "lucide-react";

export default function DoctorTopBar({ doctorName, onMenuClick }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-20 px-4 md:px-8 flex items-center justify-between shadow-sm">
      {/* Search */}
      <div className="flex items-center w-full md:w-96 gap-3">
        <button className="md:hidden p-2 rounded-lg hover:bg-gray-100" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} className="text-gray-700" />
        </button>
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search patients, appointments..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-px bg-gray-200"></div>

        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-gray-800">{doctorName || "Doctor"}</p>
            <p className="text-xs text-green-600 font-medium">Available</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-md ring-2 ring-white cursor-pointer">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
}
