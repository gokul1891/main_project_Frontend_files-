import Header from "../components/Header";
import Footer from "../components/Footer";
import doctorsHero from "../assets/doctors-hero.jpg";
import doctor1 from "../assets/doctor-1.jpg";
import doctor2 from "../assets/doctor-2.jpg";
import doctor3 from "../assets/doctor-3.jpg";
import { useEffect, useState } from "react";
import { fetchDoctors } from "../services/patientApi";


export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const images = [doctor1, doctor2, doctor3];

  useEffect(() => {
    fetchDoctors()
      .then((res) => setDoctors(res.data || []))
      .catch(() => setDoctors([]));
  }, []);

  return (
    <div>
      <Header />
      <section
        className="relative h-[320px] bg-cover bg-center"
        style={{ backgroundImage: `url(${doctorsHero})` }}
      >
        <div className="absolute inset-0 bg-white/50"></div>
        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10">
          <p className="text-sm text-gray-600 mb-2">
            Home / <span className="text-[var(--primary)]">Doctors</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-[var(--primary)]">
            Doctors
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500"></div>
      </section>

      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc, index) => (
            <div
              key={doc._id || index}
              className="group bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition"
            >
              <div className="overflow-hidden">
                <img
                  src={doc.image || images[index % images.length]}
                  alt={doc.name}
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="bg-blue-100 text-center p-6">
                <h3 className="text-lg font-semibold text-blue-900">
                  {doc.name}
                </h3>
                <p className="tracking-widest text-sm text-blue-700 mt-1">
                  {doc.specialization || doc.department}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="text-center mb-10">
          <p className="text-blue-500 tracking-widest font-semibold">GET IN TOUCH</p>
          <h2 className="text-4xl font-serif text-blue-900">Contact</h2>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {[
            { title: "EMERGENCY", value: "99524-04890\n96981-25979" },
            { title: "LOCATION", value: "TIRUPUR\nINDIA" },
            { title: "EMAIL", value: "anbuhospital@gmail.com" },
            { title: "WORKING HOURS", value: "Mon-Sun\n09:00-20:00" },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 text-center rounded-lg ${
                i === 1 ? "bg-blue-900 text-white" : "bg-blue-100 text-blue-900"
              }`}
            >
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="whitespace-pre-line text-sm">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
