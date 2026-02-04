import { useState, useEffect } from "react";
import DoctorSidebar from "../components/doctor/DoctorSidebar";
import DoctorTopBar from "../components/doctor/DoctorTopBar";
import DoctorOverview from "../components/doctor/DoctorOverview";
import DoctorAppointments from "../components/doctor/DoctorAppointments";
import { fetchDoctorProfile } from "../services/doctorApi";

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [doctor, setDoctor] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchDoctorProfile()
      .then((res) => setDoctor(res.data))
      .catch((err) => console.error("Failed to load profile", err));
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <DoctorOverview />;
      case "appointments":
        return <DoctorAppointments />;
      case "patients":
        return <div className="p-8 text-center text-gray-500">Patients List Coming Soon</div>;
      default:
        return <DoctorOverview />;
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <DoctorSidebar
        activeTab={activeTab}
        setActiveTab={(id) => {
          setActiveTab(id);
          setSidebarOpen(false);
        }}
        sidebarOpen={sidebarOpen}
      />
      
      <div className="flex-1 md:ml-64 flex flex-col transition-all duration-300">
        {sidebarOpen && <div className="fixed inset-0 bg-black/30 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
        <DoctorTopBar doctorName={doctor?.user?.name} onMenuClick={() => setSidebarOpen((v) => !v)} />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="fade-in-up max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
