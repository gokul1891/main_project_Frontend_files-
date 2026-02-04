import { Search, Bell, Mail, User, Calendar, Menu } from "lucide-react";

export default function TopBar({ onMenuClick }) {
  const currentDate = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="h-16 bg-white shadow-sm flex items-center justify-between px-4 md:px-8 sticky top-0 z-40">
      {/* Search Bar */}
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded-lg hover:bg-gray-100" onClick={onMenuClick} aria-label="Open menu">
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full md:w-96 border border-transparent focus-within:border-blue-500 focus-within:bg-white transition-all">
        <Search className="w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search Keyword..."
          className="bg-transparent border-none outline-none ml-3 text-sm text-gray-600 w-full placeholder-gray-400"
        />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        {/* Date Display */}
        <div className="hidden md:flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
          <Calendar className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-semibold text-gray-600">{currentDate}</span>
        </div>

        {/* Icons Removed as per request */}
        {/* <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Mail className="w-5 h-5 text-gray-500" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full border border-white"></span>
          </button>
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Bell className="w-5 h-5 text-gray-500" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
        </div> */}

        {/* Profile */}
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-gray-800">Admin</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 p-0.5">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
               <User className="w-6 h-6 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
