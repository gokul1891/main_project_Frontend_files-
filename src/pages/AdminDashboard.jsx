import { useState } from "react";
import Sidebar from "../components/admin/Sidebar";
import TopBar from "../components/admin/TopBar";
import Overview from "../components/admin/Overview";
import DoctorsManager from "../components/admin/DoctorsManager";
import StaffManager from "../components/admin/StaffManager";
import PatientsList from "../components/admin/PatientsList";
import AppointmentsList from "../components/admin/AppointmentsList";
import MessagesList from "../components/admin/MessagesList";
import BloodDonorsManager from "../components/admin/BloodDonorsManager";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "doctors":
        return <DoctorsManager />;
      case "staff":
        return <StaffManager />;
      case "patients":
        return <PatientsList />;
      case "appointments":
        return <AppointmentsList />;
      case "messages":
        return <MessagesList />;
      case "blood-donors":
        return <BloodDonorsManager />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(id) => {
          setActiveTab(id);
          setSidebarOpen(false);
        }}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col transition-all duration-300">
        {sidebarOpen && <div className="fixed inset-0 bg-black/30 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
        {/* Top Navigation Bar */}
        <TopBar onMenuClick={() => setSidebarOpen((v) => !v)} />

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="fade-in-up max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
