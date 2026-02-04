import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Droplet, X, Phone, Calendar } from "lucide-react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

// IMAGES (restore these)
import doctorImg from "../assets/doctor.png";
import teamImg from "../assets/team.jpg";
import serviceImg1 from "../assets/service-1.jpg";
import serviceImg2 from "../assets/service-2.jpg";
import appointmentBg from "../assets/appointment-bg.jpg";
import doctor1 from "../assets/doctor-1.jpg";
import doctor2 from "../assets/doctor-2.jpg";
import doctor3 from "../assets/doctor-3.jpg";
import { fetchDoctors } from "../services/patientApi";


export default function Home() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [showBloodModal, setShowBloodModal] = useState(false);
  const [donorForm, setDonorForm] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    phone: "",
    address: "",
    email: ""
  });
  const doctorImages = [doctor1, doctor2, doctor3];

  const handleDonorChange = (e) => {
    setDonorForm({ ...donorForm, [e.target.name]: e.target.value });
  };

  const handleDonorSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://main-project-backend-files.onrender.com/api/blood/register", donorForm);
      alert("Thank you for registering as a blood donor!");
      setShowBloodModal(false);
      setDonorForm({ name: "", age: "", gender: "", bloodGroup: "", phone: "", address: "", email: "" });
    } catch (err) {
      console.error(err);
      alert("Registration failed. Please try again.");
    }
  };

  useEffect(() => {
    fetchDoctors()
      .then((res) => setDoctors(res.data || []))
      .catch(() => setDoctors([]));
  }, []);

  const departments = Array.from(
    new Set(
      (doctors || []).map((d) => d.specialization || d.department).filter(Boolean)
    )
  );
  const handleBookClick = (e) => {
    e.preventDefault();
    navigate("/patient/dashboard");
  };
  return (
    <div className="overflow-x-hidden">
      {/* HEADER */}
      <Header />

      {/* HERO */}
      <section className="bg-[var(--soft)] px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[var(--secondary)] tracking-widest font-semibold">
              CARING FOR LIFE
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-[var(--primary)] mt-4">
              Leading the Way in Medical Excellence
            </h2>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src={doctorImg}
              alt="Doctor"
              className="w-full max-w-sm md:max-w-md"
            />
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="bg-white px-6 md:px-10 py-20 text-center">
        <p className="text-[var(--secondary)] tracking-widest font-semibold">
          WELCOME TO ANBU HOSPITAL
        </p>
        <h2 className="mt-4 text-3xl md:text-4xl font-serif text-[var(--primary)]">
          A Great Place to Receive Care
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-gray-600">
          At Anbu Hospital, we are dedicated to providing compassionate, high-quality healthcare in a safe and welcoming environment. Our experienced medical professionals combine advanced medical technology with personalized care to ensure every patient receives the attention they deserve. We believe in treating not just illnesses, but people — with dignity, empathy, and respect. From preventive care to specialized treatments, Anbu Hospital is committed to improving lives and promoting long-term well-being for individuals and families in our community.
        </p>

        <div className="mt-12">
          <img src={teamImg} className="w-full h-64 object-cover rounded" />
        </div>
      </section>

     {/* ================= OUR SERVICES ================= */}
<section className="bg-white py-20 px-6 md:px-10">
  {/* TITLE */}
  <div className="text-center mb-16">
    <p className="text-[var(--secondary)] tracking-widest font-semibold">
      CARE YOU CAN BELIEVE IN
    </p>
    <h2 className="text-3xl md:text-4xl font-serif text-[var(--primary)] mt-2">
      Our Services
    </h2>
  </div>

  <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

    {/* LEFT MENU */}
    <div className="border rounded-xl overflow-hidden">
      {[
        "Free Checkup",
        "Cardiogram",
        "Dna Testing",
        "Blood Bank",
      ].map((item, index) => (
        <div
          key={index}
          className={`py-6 text-center cursor-pointer text-sm font-medium
            ${
              item === ""
                ? "bg-[var(--primary)] text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            } border-b`}
        >
          {item}
        </div>
      ))}

      <div className="bg-[var(--primary)] text-white py-5 text-center cursor-pointer">
        View All
      </div>
    </div>

    {/* MIDDLE CONTENT */}
    <div>
      <h3 className="text-xl md:text-2xl font-semibold mb-6">
        A passion for putting patients first.
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {[
          "A Passion for Healing",
          "5-Star Care",
          "All our best",
          "Believe in Us",
          "Always Caring",
          "A Legacy of Excellence",
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-gray-700">
            <span className="w-2 h-2 bg-[var(--secondary)] rounded-full"></span>
            {item}
          </div>
        ))}
      </div>

      <p className="text-gray-600 leading-relaxed mb-4">
        At Anbu Hospital, our mission is rooted in a deep commitment to patient-centered care. We approach every treatment with compassion, integrity, and a genuine passion for healing. Our team strives to deliver 5-star medical services by combining clinical excellence with personal attention, ensuring that every patient feels supported and valued. 
      </p>

   
    </div>

    {/* RIGHT IMAGES */}
    <div className="flex flex-col gap-6">
      <img
        src={serviceImg1}
        alt="Service 1"
        className="rounded-lg object-cover"
      />
      <img
        src={serviceImg2}
        alt="Service 2"
        className="rounded-lg object-cover"
      />
    </div>
  </div>
</section>

      {/* ================= OUR SPECIALITIES ================= */}
<section className="bg-white py-20 px-6 md:px-10">
  <div className="text-center mb-12">
    <p className="text-[var(--secondary)] tracking-widest font-semibold">
      ALWAYS CARING
    </p>
    <h2 className="text-3xl md:text-4xl font-serif text-[var(--primary)] mt-2">
      Our Specialities
    </h2>
  </div>

  <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border border-gray-200">
    {[
      "Neurology",
      "Bones",
      "Oncology",
      "Otorhinolaryngology",
      "Ophthalmology",
      "Cardiovascular",
      "Pulmonology",
      "Renal Medicine",
      "Gastroenterology",
      "Urology",
      "Dermatology",
      "Gynaecology",
    ].map((item, index) => (
      <div
        key={index}
        className={`border border-gray-100 h-40 flex flex-col items-center justify-center gap-3 cursor-pointer
        ${
          item === ""
            ? "bg-[var(--primary)] text-white"
            : "hover:bg-[var(--primary)] hover:text-white"
        }
        transition-all duration-300`}
      >
        {/* ICON */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21s-6-4.35-9-8.5C-1 6.5 5 2 12 7c7-5 13-.5 9 5.5C18 16.65 12 21 12 21z"
          />
        </svg>

        <p className="text-sm font-medium text-center">{item}</p>
      </div>
    ))}
  </div>
</section>


   {/* ================= BOOK APPOINTMENT ================= */}
<section
  className="relative py-20 px-6 md:px-10 bg-cover bg-center"
  style={{ backgroundImage: `url(${appointmentBg})` }}
>
  {/* overlay */}
  <div className="absolute inset-0 bg-white/80"></div>

  <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

    {/* LEFT TEXT */}
    <div>
      <h2 className="text-3xl md:text-4xl font-serif text-[var(--secondary)] mb-4">
        Book an Appointment
      </h2>
      <p className="text-gray-600 max-w-md">
        For More Information Book an Appointment To our repest full Doctors 
      </p>
    </div>

    {/* FORM BOX */}
    <form className="bg-[var(--primary)] rounded-lg overflow-hidden">

      {/* GRID */}
      <div className="grid grid-cols-2 text-white text-sm">

        <input className="form-cell" placeholder="Name" />
        <select className="form-cell">
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input className="form-cell" placeholder="Email" />
        <input className="form-cell" placeholder="Phone" />

        <input type="date" className="form-cell" />
        <input type="time" className="form-cell" />

        <select className="form-cell">
          <option>
            Doctor ({doctors.length})
          </option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name}
            </option>
          ))}
        </select>

        <select className="form-cell">
          <option>Department</option>
          {departments.map((dep) => (
            <option key={dep} value={dep}>
              {dep}
            </option>
          ))}
        </select>

        <textarea
          className="form-cell col-span-2 h-28 resize-none"
          placeholder="Message"
        />
      </div>

      {/* SUBMIT */}
      <button
        type="button"
        onClick={handleBookClick}
        className="w-full bg-[var(--button)] text-[var(--primary)] font-semibold py-4"
      >
        BOOK NOW (Login Required)
      </button>
    </form>
  </div>
</section>




      {/* DOCTORS */}
      
      {/* DOCTORS */}
<section className="bg-white py-20 px-6 md:px-10">
  <div className="text-center mb-12">
    <p className="text-[var(--secondary)] tracking-widest font-semibold">
      TRUSTED CARE
    </p>
    <h2 className="text-3xl md:text-4xl font-serif text-[var(--primary)] mt-2">
      Our Doctors
    </h2>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
    {doctors.slice(0, 3).map((doc, i) => (
      <div
        key={i}
        className="rounded-xl overflow-hidden shadow hover:shadow-lg transition"
      >
        {/* IMAGE (FIXED SIZE) */}
        <img
          src={doc.image || doctorImages[i % doctorImages.length]}
          alt={doc.name}
          className="w-full h-64 object-cover"
        />

        {/* TEXT */}
        <div className="bg-[var(--button)] text-center py-4">
          <h4 className="font-semibold text-[var(--primary)]">
            {doc.name}
          </h4>
          <p className="text-sm text-gray-600">
            {doc.specialization || doc.department}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* FOOTER */}
      <Footer />

      {/* Floating Blood Donor Button */}
      <button
        onClick={() => setShowBloodModal(true)}
        className="fixed bottom-8 right-8 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 transition-all z-50 animate-bounce"
        title="Register as Blood Donor"
      >
        <Droplet size={24} fill="currentColor" />
      </button>

      {/* Blood Donor Modal */}
      {showBloodModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-red-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-full">
                  <Droplet className="text-red-600" size={24} fill="currentColor" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Register as Donor</h2>
                  <p className="text-red-600 text-sm font-medium">Join our community of life savers</p>
                </div>
              </div>
              <button 
                onClick={() => setShowBloodModal(false)}
                className="p-2 hover:bg-red-100 rounded-full text-gray-500 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar bg-gray-50">
              <form onSubmit={handleDonorSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      name="name" 
                      value={donorForm.name} 
                      onChange={handleDonorChange} 
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none" 
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                    <input 
                      required 
                      type="number" 
                      name="age" 
                      value={donorForm.age} 
                      onChange={handleDonorChange} 
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none" 
                      placeholder="e.g. 25"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <select 
                      required 
                      name="gender" 
                      value={donorForm.gender} 
                      onChange={handleDonorChange} 
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                    <select 
                      required 
                      name="bloodGroup" 
                      value={donorForm.bloodGroup} 
                      onChange={handleDonorChange} 
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                    >
                      <option value="">Select Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input 
                      required 
                      type="tel" 
                      name="phone" 
                      value={donorForm.phone} 
                      onChange={handleDonorChange} 
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none" 
                      placeholder="9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={donorForm.email} 
                      onChange={handleDonorChange} 
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none" 
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <textarea 
                    name="address" 
                    value={donorForm.address} 
                    onChange={handleDonorChange} 
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none" 
                    rows="3"
                    placeholder="Enter your full address"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  <Droplet size={20} fill="currentColor" />
                  Register as Donor
                </button>
              </form>
            </div>
            
            <div className="p-4 border-t bg-white text-center text-sm text-gray-500">
              Your details will be securely stored and only used for emergency blood requirements.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
