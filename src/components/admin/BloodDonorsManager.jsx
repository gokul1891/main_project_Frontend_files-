import { useState, useEffect } from "react";
import { fetchBloodDonors, deleteBloodDonor } from "../../services/adminApi"; // Need to add these to api service
import { Search, Plus, Trash2, Droplet, Calendar, Phone } from "lucide-react";

export default function BloodDonorsManager() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDonors = async () => {
    try {
      const { data } = await fetchBloodDonors();
      setDonors(data);
    } catch (err) {
      console.error("Failed to load donors", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDonors();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to remove this donor?")) {
      try {
        await deleteBloodDonor(id);
        loadDonors();
      } catch (err) {
        console.error(err);
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Blood Donors</h1>
          <p className="text-gray-500 text-sm">Home » Blood Donors</p>
        </div>
        <div className="flex gap-4">
          <div className="flex gap-2">
             <button className="p-2 border rounded-lg hover:bg-gray-50"><Search size={18} className="text-gray-600"/></button>
          </div>
        </div>
      </div>

      {/* Donors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {donors.map((donor) => (
          <div key={donor._id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
            <div className="absolute top-4 right-4">
               <button 
                onClick={() => handleDelete(donor._id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
               >
                 <Trash2 size={18} />
               </button>
            </div>
            
            <div className="flex flex-col items-center mb-6">
              <div className="w-20 h-20 rounded-full bg-red-50 mb-4 flex items-center justify-center border-2 border-red-100">
                <span className="text-2xl font-bold text-red-600">{donor.bloodGroup}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 text-center">{donor.name}</h3>
              <p className="text-gray-500 text-sm">{donor.age} Years, {donor.gender}</p>
            </div>

            <div className="space-y-3 border-t border-gray-100 pt-4">
               <div className="flex items-center text-gray-600 text-sm">
                  <Phone size={16} className="mr-2 text-gray-400" />
                  <span>{donor.phone}</span>
               </div>
               {donor.lastDonationDate && (
                <div className="flex items-center text-gray-600 text-sm">
                    <Calendar size={16} className="mr-2 text-gray-400" />
                    <span>Last: {new Date(donor.lastDonationDate).toLocaleDateString()}</span>
                </div>
               )}
            </div>
          </div>
        ))}
      </div>

      {donors.length === 0 && !loading && (
         <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
            <Droplet className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No blood donors registered yet.</p>
         </div>
      )}
    </div>
  );
}
