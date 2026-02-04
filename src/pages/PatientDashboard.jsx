import { useState, useEffect } from "react";
import PatientSidebar from "../components/patient/PatientSidebar";
import PatientTopBar from "../components/patient/PatientTopBar";
import PatientOverview from "../components/patient/PatientOverview";
import BookAppointment from "../components/patient/BookAppointment";
import MyAppointments from "../components/patient/MyAppointments";
import { fetchMyAppointments, fetchMyProfile } from "../services/patientApi";

export default function PatientDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [appointments, setAppointments] = useState([]);
  const [patientProfile, setPatientProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const loadData = async () => {
    try {
      const [apptData, profileData] = await Promise.all([
        fetchMyAppointments(),
        fetchMyProfile()
      ]);
      setAppointments(apptData.data);
      setPatientProfile(profileData.data);
    } catch (error) {
      console.error("Failed to load data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <PatientSidebar
        activeTab={activeTab}
        setActiveTab={(id) => {
          setActiveTab(id);
          setSidebarOpen(false);
        }}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden md:ml-64">
        {sidebarOpen && <div className="fixed inset-0 bg-black/30 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
        <PatientTopBar onMenuClick={() => setSidebarOpen((v) => !v)} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto">
              {activeTab === "overview" && <PatientOverview appointments={appointments} profile={patientProfile} />}
              {activeTab === "book" && <BookAppointment onAppointmentBooked={loadData} />}
              {activeTab === "appointments" && <MyAppointments appointments={appointments} />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
